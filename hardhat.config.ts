import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";

const config: HardhatUserConfig = {
  solidity: "0.8.24",
  paths: {
    // Shared with Foundry: both toolchains compile the same sources.
    sources: "./src",
    tests: "./test/hardhat",
  },
  networks: {
    // Tenderly Virtual Environment: VNet "Husband Media" (org: Mayrisa)
    tenderly_katana: {
      url: "https://virtual.katana.eu.rpc.tenderly.co/mayrisa/project/187e21-b5376c",
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
    },
  },
};

export default config;
