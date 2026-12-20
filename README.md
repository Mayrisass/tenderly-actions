# Tenderly Web3 Actions

<div align="center">
    <a href="https://tenderly.co">
        <img src="https://storage.googleapis.com/tenderly-public-assets/tenderly-logo-purple.png" alt="Tenderly" width="100%" height="auto" style="background-color: #ffffffb2; padding: 10px 20px; margin-bottom: 20px; box-sizing: border-box; max-width:200px;" />
    </a>
</div>

<div align="center">

[![npm](https://img.shields.io/npm/v/@tenderly%2Factions.svg)](https://www.npmjs.org/package/@tenderly/actions)
[![Twitter](https://img.shields.io/twitter/follow/TenderlyApp?style=social)](https://twitter.com/intent/follow?screen_name=TenderlyApp)
[![Github](https://img.shields.io/github/stars/Tenderly/tenderly-actions?style=social)](https://github.com/Tenderly/tenderly-actions)

</div>

## Packages

This repository contains the following packages:

- **actions** - Contains the code for your Web3 Actions. You can find the package at the NPM registry under [@tenderly/actions](https://www.npmjs.com/package/@tenderly/actions).
- **actions-test** - Contains the testing library for your Web3 Actions. You can find the package at the NPM registry under [@tenderly/actions-test](https://www.npmjs.com/package/@tenderly/actions-test).

## Introduction

[Tenderly](https://tenderly.co) Web3 Actions are programmable hooks for smart contract and chain events. They can also
be serverless backends for your dapps. A Web3 Action is a regular TypeScript/JavaScript function that runs on Tenderly
infrastructure.

A Web3 Action comes with key-value storage for data you need to persist and secrets management for sensitive information
such as API keys. You can think of Web3 Actions as infrastructure building a Web3 version of IFTTT/Zapier automation,
allowing you to glue together your smart contracts, on-chain events, dapp frontends, APIs, and other services.

![Web3 Actions](https://storage.googleapis.com/tenderly-public-assets/web3-actions/tenderly-web3-actions-breakdown.webp)

Based on the trigger rules you define, external on-chain or off-chain events will trigger your Web3 Action and your
TypeScript/JavaScript code will handle the event instantly.

With Web3 Actions, you can build systems that let you be timely informed about non-trivial events. This way, you can
improve your dapp in terms of UX and interactivity and enhance your project through the depth of information you can
collect or share through notifications.

> The code Web3 Actions run is called a **function**. Function must be written in TypeScript/JavaScript and runs in
**Node** runtime. Specification of events that your action listens to is called a **trigger**.

## Getting Started

Follow these guides to quickly get started with building Web3 Actions via the browser or command line tools.

Read our [documentation](https://docs.tenderly.co/web3-actions/intro-to-web3-actions) to get started with Tenderly Web3 Actions.

Setting up Web3 Actions requires you to write TypeScript/JavaScript code for your functions. Building your Web3 Actions
using Tenderly CLI includes defining triggers in a [yaml configuration file](https://docs.tenderly.co/web3-actions/references/project-structure#the-tenderly.yaml-file-structure).
The defined trigger and yaml configuration become an integral part of your project’s codebase.

- [Deploy Web3 Actions via Tenderly Dashboard](https://docs.tenderly.co/web3-actions/tutorials-and-quickstarts/deploy-web3-actions-via-dashboard) - Learn how to set up and deploy Web3 Actions directly in your browser.
- [Deploy Web3 Actions via Tenderly CLI](https://docs.tenderly.co/web3-actions/tutorials-and-quickstarts/deploy-web3-action-via-cli) - Learn how to install the Tenderly CLI, define triggers using the YAML configuration, and set up and deploy Web3 Actions through the command line.
- [Local Development and Testing](https://docs.tenderly.co/web3-actions/references/local-development-and-testing) - Learn how to test your Web3 Actions locally before deploying them to Tenderly.

### Supported Networks

Tenderly Web3 Actions are currently supported on the [following networks](https://docs.tenderly.co/web3-actions/references/networks).

## Local Development Against a Tenderly VNet

This repository is wired to the Tenderly Virtual Environment below, for contract
development and for actions that need to read from it.

| Setting | Value |
| --- | --- |
| VNet | Husband Media |
| Organization | Mayrisa |
| Network | katana |
| RPC | `https://virtual.katana.eu.rpc.tenderly.co/mayrisa/project/187e21-b5376c` |

### Layout

```
src/                  Solidity sources (shared by Foundry and Hardhat)
test/                 Foundry tests (*.t.sol)
test/hardhat/         Hardhat tests (*.test.ts)
script/               Foundry deployment scripts
scripts/              Hardhat scripts (check-vnet.ts, deploy.ts)
templates/vnet-katana Web3 Action template that reads from the VNet
```

Both toolchains compile the same `src/` directory: `foundry.toml` sets
`src = "src"`, and `hardhat.config.ts` sets `paths.sources = "./src"`.

### Setup

```bash
npm install                 # Hardhat toolchain
cp .env.example .env        # then paste your PRIVATE_KEY (never commit it)
```

### Common commands

```bash
# Health check: chain ID, block number, signer balance
npm run verify:katana

# Compile / test / deploy (Hardhat)
npm run compile
npx hardhat test
npm run deploy:katana

# Compile / test / deploy (Foundry)
forge build
forge test
forge script script/Deploy.s.sol:DeployCounter --rpc-url katana --broadcast
```

Foundry needs forge-std once:

```bash
forge install foundry-rs/forge-std
```

The `katana` RPC alias comes from `[rpc_endpoints]` in `foundry.toml`, so
`--rpc-url katana` works without repeating the URL.

### Web3 Actions against the VNet

`templates/vnet-katana` is an action that records the VNet's latest block number
into project storage. It resolves the RPC URL in this order:

1. secret `TENDERLY_VNET_KATANA_RPC_URL` (rotate the VNet without redeploying)
2. the Tenderly gateway for `Network.KATANA`
3. the VNet URL compiled into the action

```bash
tenderly actions deploy --project Mayrisa
```

Add the secret in the Tenderly dashboard, or omit it and let the gateway handle
authentication.

### Secrets

- `PRIVATE_KEY` is read from the environment only; `.env` is gitignored.
- Hardhat guards the account list: with no `PRIVATE_KEY` the config still loads,
  so `compile`/`test` work without a key.
- No key material is committed anywhere in this repository.

## Contributors

<a href="https://github.com/Tenderly/tenderly-actions/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=Tenderly/tenderly-actions&max=100&columns=20" alt="tenderly-contributors" />
</a>
