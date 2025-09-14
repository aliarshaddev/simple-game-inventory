<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Item;
use App\Services\ItemCache;
use App\Services\RabbitMQPublisher;
use Illuminate\Support\Facades\Log;

class ItemController extends Controller
{
    public function __construct(protected ItemCache $cache, protected RabbitMQPublisher $publisher){}

    public function index()
    {
        if($cached = $this->cache->get()){
            return response()->json(['data' => $cached, 'cached' => true]);
        }
        $items = Item::orderBy('id', 'desc')->get()->toArray();
        $this->cache->put($items);
        return response()->json(['data' => $items, 'cached' => false]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'type' => 'required|string|max:100',
            'rarity' => 'required|string|max:100',
            'quantity' => 'required|integer|min:0',
        ]);

        $item = Item::create($data);
        $this->cache->clear();

        $eventName = 'item.added';
        $event = ['event' => $eventName, 'item' => $item->toArray(), 'timestamp' => now()->toISOString()];
        $this->publisher->publish($eventName, $event);
        Log::info(json_encode($event));

        return response()->json(['data' => $item], 201);
    }

    public function updateQuantity(Request $request, int $id)
    {
        $data = $request->validate([
            'quantity' => 'required|integer|min:0',
        ]);
        $item = Item::findOrFail($id);
        $item->update(['quantity' => $data['quantity']]);
        $this->cache->clear();

        $eventName = 'item.updated_quantity';
        $event = ['event' => $eventName, 'item_id' => $item->id, 'quantity' => $item->quantity, 'timestamp' => now()->toISOString()];
        $this->publisher->publish($eventName, $event);
        Log::info(json_encode($event));

        return response()->json(['data' => $item], 201);
    }

    public function destroy(int $id)
    {
        $item = Item::findOrFail($id);
        $itemArr = $item->toArray();
        $item->delete();
        $this->cache->clear();

        $eventName = 'item.removed';
        $event = ['event' => $eventName, 'item_id' => $item->id, 'quantity' => $item->quantity, 'timestamp' => now()->toISOString()];
        $this->publisher->publish($eventName, $event);
        Log::info(json_encode($event));

        return response()->json(['data' => $item], 201);
    }
}
