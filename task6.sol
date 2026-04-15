// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract HospitalQueue {
    address public owner;
    address public allowedAddress = 0xAb8483F64d9C6d1EcF9b849Ae677dD3315835cb2;
    uint public minPayment = 1 ether;
    address public transferAddress = 0x4B20993Bc481177ec7E8f571ceCaE8A9e22C02db;
    address public premiumAddress = 0x78731D3Ca6b7E34aC0F824c42a7cC18A495cabaB;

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
        if (msg.value > 2 ether) {
            payable(premiumAddress).transfer(msg.value);
        } else {
            payable(transferAddress).transfer(msg.value);
        }
        queue.push(Patient(msg.sender, block.timestamp));
    }
}