// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract HospitalQueue {
    address public owner;
    address public allowedAddress = 0xAb8483F64d9C6d1EcF9b849Ae677dD3315835cb2;
    uint public minPayment = 1 ether;

    struct Patient {
        address patientAddress;
        uint timestamp;
    }

    Patient[] public queue;

    constructor() {
        owner = msg.sender;
    }

    function register() public payable {
        require(msg.sender == allowedAddress, "Not allowed");
        require(msg.value >= minPayment, "Insufficient payment");
        queue.push(Patient(msg.sender, block.timestamp));
    }
}