// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Script, console} from "forge-std/Script.sol";
import {Counter} from "../src/Counter.sol";

/// @notice Deploys Counter to the Tenderly VNet (Husband Media / katana).
///
/// @dev    Requires forge-std: forge install foundry-rs/forge-std
///
///         export PRIVATE_KEY=0x...   # never commit this
///         forge script script/Deploy.s.sol:DeployCounter \
///           --rpc-url katana --broadcast
///
///         `katana` resolves via [rpc_endpoints] in foundry.toml.
contract DeployCounter is Script {
    function run() external returns (Counter counter) {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");

        vm.startBroadcast(deployerPrivateKey);
        counter = new Counter();
        vm.stopBroadcast();

        console.log("Counter deployed at:", address(counter));
        console.log("Chain ID:", block.chainid);
    }
}
