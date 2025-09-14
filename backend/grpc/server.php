<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Item;
// use Inventory\InventoryServiceService;
// use Inventory\ItemRequest;
// use Inventory\ItemResponse;

class InventoryServiceImpl /* extends \Inventory\InventoryServiceService */ {
    public function GetItemById($ctx, $req, $resp)
    {
        $id = $req->getId();
        $item = Item::findOrFail($id);

        $out = new \Inventory\ItemResponse();
        $out->setId($item->id);
        $out->setName($item->name);
        $out->setType($item->type);
        $out->setRarity($item->rarity);
        $out->setQuantity($item->quantity);
        return $out;
    }
}

// Example using PECL grpc (pseudo):
// $server = new \Grpc\Server([]);
// $server->addHttp2Port('0.0.0.0:50051');
// $server->handle(new InventoryServiceImpl());
// $server->start();
// while (true) { $server->wait(); }
echo "Generate stubs & wire the gRPC server with your installed grpc API.\n";
