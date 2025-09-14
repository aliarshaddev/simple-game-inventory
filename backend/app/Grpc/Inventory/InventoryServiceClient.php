<?php
// GENERATED CODE -- DO NOT EDIT!

namespace Inventory;

/**
 */
class InventoryServiceClient extends \Grpc\BaseStub {

    /**
     * @param string $hostname hostname
     * @param array $opts channel options
     * @param \Grpc\Channel $channel (optional) re-use channel object
     */
    public function __construct($hostname, $opts, $channel = null) {
        parent::__construct($hostname, $opts, $channel);
    }

    /**
     * @param \Inventory\ItemRequest $argument input argument
     * @param array $metadata metadata
     * @param array $options call options
     * @return \Grpc\UnaryCall<\Inventory\ItemResponse>
     */
    public function GetItemById(\Inventory\ItemRequest $argument,
      $metadata = [], $options = []) {
        return $this->_simpleRequest('/inventory.InventoryService/GetItemById',
        $argument,
        ['\Inventory\ItemResponse', 'decode'],
        $metadata, $options);
    }

}
