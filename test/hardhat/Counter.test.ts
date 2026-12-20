import { expect } from "chai";
import { ethers } from "hardhat";

/**
 * Hardhat tests for src/Counter.sol (runs on the in-process Hardhat Network).
 *
 *   npx hardhat test
 *
 * To run against the Tenderly VNet instead, swap the `describe` wrapper for
 * `describe("Counter (tenderly_katana)", ...)` and run with
 * `--network tenderly_katana`.
 */
describe("Counter", function () {
  async function deployCounter() {
    const Counter = await ethers.getContractFactory("Counter");
    const counter = await Counter.deploy();
    await counter.waitForDeployment();
    return counter;
  }

  it("starts at zero", async function () {
    const counter = await deployCounter();
    expect(await counter.number()).to.equal(0n);
  });

  it("sets a number", async function () {
    const counter = await deployCounter();
    await counter.setNumber(42);
    expect(await counter.number()).to.equal(42n);
  });

  it("increments", async function () {
    const counter = await deployCounter();
    await counter.increment();
    expect(await counter.number()).to.equal(1n);
  });

  it("emits NumberChanged", async function () {
    const counter = await deployCounter();
    await expect(counter.setNumber(7))
      .to.emit(counter, "NumberChanged")
      .withArgs(7n);
  });
});
