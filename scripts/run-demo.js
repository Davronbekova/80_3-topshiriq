const hre = require('hardhat');

async function main() {
  const [deployer, allowed, receiver, premium] = await hre.ethers.getSigners();

  const ShifoxonaNavbat = await hre.ethers.getContractFactory('ShifoxonaNavbat');
  const contract = await ShifoxonaNavbat.deploy(
    allowed.address,
    receiver.address,
    premium.address,
    hre.ethers.parseEther('1')
  );

  await contract.waitForDeployment();
  console.log('Contract deployed to:', contract.target);
  console.log('Owner:', deployer.address);
  console.log('Allowed sender:', allowed.address);

  const tx = await contract.connect(allowed).register({
    value: hre.ethers.parseEther('1'),
  });
  await tx.wait();

  const balance = await contract.balances(allowed.address);
  console.log('Allowed address balance stored in contract:', hre.ethers.formatEther(balance));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
