// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract ShifoxonaNavbat {
    address public owner;
    address public allowedAddress;
    uint256 public minPayment;
    address public transferAddress;
    address public premiumAddress;

    mapping(address => uint256) public balances;

    struct Patient {
        address patientAddress;
        uint256 timestamp;
    }

    Patient[] public queue;

    event PaymentReceived(address indexed sender, uint256 amount);

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    constructor(address _allowedAddress, address _transferAddress, address _premiumAddress, uint256 _minPayment) {
        owner = msg.sender;
        allowedAddress = _allowedAddress;
        transferAddress = _transferAddress;
        premiumAddress = _premiumAddress;
        minPayment = _minPayment;
    }

    function register() public payable {
        require(msg.sender == allowedAddress, "Not allowed address");
        require(msg.value >= minPayment, "Insufficient payment");

        balances[msg.sender] += msg.value;
        emit PaymentReceived(msg.sender, msg.value);

        if (msg.value > 2 ether) {
            payable(premiumAddress).transfer(msg.value);
        } else {
            payable(transferAddress).transfer(msg.value);
        }

        queue.push(Patient(msg.sender, block.timestamp));
    }

    function withdraw() public onlyOwner {
        payable(owner).transfer(address(this).balance);
    }
}
