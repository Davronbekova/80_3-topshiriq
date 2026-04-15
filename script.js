// script.js
let web3;
let contract;
const contractAddress = '0xYourContractAddressHere'; // Replace with deployed contract address
const contractABI = [
    {
        "inputs": [],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "inputs": [],
        "name": "register",
        "outputs": [],
        "stateMutability": "payable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "withdraw",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "name": "balances",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "owner",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "name": "queue",
        "outputs": [
            {
                "internalType": "address",
                "name": "patientAddress",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "timestamp",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "sender",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "PaymentReceived",
        "type": "event"
    }
];

document.getElementById('connectWallet').addEventListener('click', async () => {
    if (window.ethereum) {
        web3 = new Web3(window.ethereum);
        try {
            await window.ethereum.request({ method: 'eth_requestAccounts' });
            contract = new web3.eth.Contract(contractABI, contractAddress);
            document.getElementById('registerForm').style.display = 'block';
            document.getElementById('status').innerText = 'Wallet connected!';
        } catch (error) {
            document.getElementById('status').innerText = 'Connection failed: ' + error.message;
        }
    } else {
        document.getElementById('status').innerText = 'MetaMask not detected. Please install MetaMask.';
    }
});

document.getElementById('register').addEventListener('click', async () => {
    const amount = document.getElementById('paymentAmount').value;
    if (!amount || amount < 1) {
        document.getElementById('status').innerText = 'Please enter a valid payment amount (min 1 ETH).';
        return;
    }
    const accounts = await web3.eth.getAccounts();
    try {
        await contract.methods.register().send({
            from: accounts[0],
            value: web3.utils.toWei(amount, 'ether')
        });
        document.getElementById('status').innerText = 'Registration successful!';
    } catch (error) {
        document.getElementById('status').innerText = 'Registration failed: ' + error.message;
    }
});