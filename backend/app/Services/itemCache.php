<?php

namespace App\Services;
use Illuminate\Support\Facades\Cache;

class ItemCache
{
    const KEY = 'items:list';
    const TTL = 60; // seconds

    public function get(): ?array { return Cache::get(self::KEY); }
    public function put(array $items): void { Cache::put(self::KEY, $items, self::TTL); }
    public function clear(): void { Cache::forget(self::KEY); }
}