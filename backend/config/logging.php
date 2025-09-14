<?php

use Monolog\Formatter\JsonFormatter;

return [
    'default' => env('LOG_CHANNEL', 'stack'),
    'channels' => [
        'stack' => [
            'driver' => 'stack',
            'channels' => ['single_json'],
            'ignore_exceptions' => false,
        ],
        'single_json' => [
            'driver' => 'single',
            'path' => storage_path('logs/laravel.json.log'),
            'level' => env('LOG_LEVEL', 'debug'),
            'tap' => [App\Logging\CustomizeJsonFormatter::class],
        ],
    ],
];
