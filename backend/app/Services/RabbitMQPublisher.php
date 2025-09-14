<?php

namespace App\Services;

use PhpAmqpLib\Connection\AMQPStreamConnection;
use PhpAmqpLib\Message\AMQPMessage;

class RabbitMQPublisher
{
    protected string $exchange;
    protected AMQPStreamConnection $conn;

    public function __construct()
    {
        $this->exchange = config('rabbitmq.exchange');
        $this->conn = new AMQPStreamConnection(
            config('rabbitmq.host'),
            (int)config('rabbitmq.port'),
            config('rabbitmq.user'),
            config('rabbitmq.pass')
        );
    }

    public function publish(string $routingKey, array $payload): void
    {
        $ch = $this->conn->channel();
        $ch->exchange_declare($this->exchange, 'topic', false, true, false);
        $msg = new AMQPMessage(json_encode($payload, JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES));
        $ch->basic_publish($msg, $this->exchange, $routingKey);
        $ch->close();
    }

    public function __destruct()
    {
        if (isset($this->conn)) $this->conn->close();
    }
}
