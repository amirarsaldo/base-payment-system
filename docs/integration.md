# Integration Guide

## Overview

This guide explains how to integrate the Base Payment System components.

## Smart Contract

- `contracts/PaymentGateway.sol` is a minimal Solidity contract for receiving ETH payments and settling funds.
- Deploy it to a test network with your preferred tool (Hardhat, Truffle, or Remix).

## Frontend

- `frontend/index.html`, `frontend/app.js`, and `frontend/styles.css` provide a basic interface to submit a payment.
- The frontend currently posts to a backend endpoint at `../api/payment.js`.

## Backend API

- `api/payment.js` is a stub Express.js router.
- Use it as a base for payment processing, order validation, or integrating with wallets and on-chain transaction submission.

## Next Steps

1. Implement a Node.js server that uses this route:
   - `const paymentRoutes = require('./api/payment');`
   - `app.use('/api/payment', paymentRoutes);`
2. Connect the frontend to a Web3 wallet to submit signed transactions.
3. Add event listeners and backend job processing for payment confirmations.
4. Secure the API and smart contract endpoints before production.
