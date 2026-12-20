// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Test} from "forge-std/Test.sol";
import {Counter} from "../src/Counter.sol";

/// @notice Foundry tests. Requires forge-std:
///         forge install foundry-rs/forge-std
///         forge test
contract CounterTest is Test {
    Counter public counter;

    function setUp() public {
        counter = new Counter();
    }

    function test_InitialValueIsZero() public view {
        assertEq(counter.number(), 0);
    }

    function test_SetNumber() public {
        counter.setNumber(42);
        assertEq(counter.number(), 42);
    }

    function test_Increment() public {
        counter.increment();
        assertEq(counter.number(), 1);

        counter.increment();
        assertEq(counter.number(), 2);
    }

    function test_EmitEvent() public {
        vm.expectEmit(true, false, false, true);
        emit Counter.NumberChanged(7);
        counter.setNumber(7);
    }
}
