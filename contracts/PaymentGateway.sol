// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract PaymentGateway {
    address public owner;
    uint256 public paymentCount;

    event PaymentReceived(address indexed payer, uint256 amount, string reference);
    event PaymentSettled(address indexed recipient, uint256 amount, string reference);

    constructor() {
        owner = msg.sender;
    }

    function pay(string calldata reference) external payable {
        require(msg.value > 0, "Payment amount must be greater than zero");
        paymentCount += 1;
        emit PaymentReceived(msg.sender, msg.value, reference);
    }

    function settle(address payable recipient, uint256 amount, string calldata reference) external {
        require(msg.sender == owner, "Only owner can settle payments");
        require(amount > 0, "Amount must be greater than zero");
        require(address(this).balance >= amount, "Insufficient contract balance");

        recipient.transfer(amount);
        emit PaymentSettled(recipient, amount, reference);
    }

    receive() external payable {
        paymentCount += 1;
        emit PaymentReceived(msg.sender, msg.value, "direct-deposit");
    }
}
