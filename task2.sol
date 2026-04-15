// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract HospitalQueue {
    address public owner;

    struct Patient {
        address patientAddress;
        uint timestamp;
    }

    Patient[] public queue;

    constructor() {
        owner = msg.sender;
    }

    function register() public payable {
        queue.push(Patient(msg.sender, block.timestamp));
    }
}