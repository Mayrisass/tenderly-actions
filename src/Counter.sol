// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title Counter
/// @notice Minimal example contract used to verify the toolchain and the
///         Tenderly VNet (Husband Media / katana) deployment path.
contract Counter {
    uint256 public number;

    event NumberChanged(uint256 indexed number);

    function setNumber(uint256 newNumber) public {
        number = newNumber;
        emit NumberChanged(newNumber);
    }

    function increment() public {
        setNumber(number + 1);
    }
}
