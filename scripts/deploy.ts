import { ethers } from "hardhat";

/**
 * Deploys Counter to the Tenderly VNet (Husband Media / katana).
 *
 *   npm run deploy:katana
 *   # or: npx hardhat run scripts/deploy.ts --network tenderly_katana
 *
 * Requires PRIVATE_KEY in the environment (see .env.example). Never commit it.
 */
async function main() {
  const [deployer] = await ethers.getSigners();

  if (!deployer) {
    throw new Error(
      "No signer available. Set PRIVATE_KEY in your .env file (see .env.example)."
    );
  }

  const network = await ethers.provider.getNetwork();
  console.log("Network   :", network.name, `(chainId ${network.chainId})`);
  console.log("Deployer  :", deployer.address);
  console.log(
    "Balance   :",
    ethers.formatEther(await ethers.provider.getBalance(deployer.address)),
    "ETH"
  );

  const Counter = await ethers.getContractFactory("Counter");
  const counter = await Counter.deploy();
  await counter.waitForDeployment();

  const address = await counter.getAddress();
  console.log("Counter   :", address);

  const tx = counter.deploymentTransaction();
  console.log("Tx hash   :", tx?.hash);
  if (tx) {
    await tx.wait();
    console.log("Confirmed :", await counter.number());
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
