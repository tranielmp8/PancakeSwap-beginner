const ethers = require("ethers");

const { 
    addressFactory,
    addressRouter,
    addressFrom,
    addressTo, 
} = require("./addressList")

const { erc20ABI, factoryABI, routerABI, pairABI } = require("./abiList");

// Standard Provider

// rpc - https://bsc-dataseed.bnbchain.org
const provider = new ethers.JsonRpcProvider("https://bsc-dataseed.bnbchain.org/");

  

  // (async () => {
  //   const block = await provider.getBlockNumber();
  //   console.log("Current BSC block:", block);
  // })();

const contractFactory = new ethers.BaseContract(
    addressFactory, 
    factoryABI, 
    provider,
  );

  // console.log(contractFactory.getPair)

const contractRouter = new ethers.Contract(
    addressRouter, 
    routerABI, 
    provider
  );

// console.log(contractRouter.getAmountsOut)

const getPrices = async (amountInHuman) => {
  const contractToken = new ethers.Contract(addressFrom, erc20ABI, provider);
  const decimals = await contractToken.decimals();
  const amountIn = ethers.parseUnits(amountInHuman, decimals).toString();


  // get amounts out
  const amountsOut = await contractRouter.getAmountsOut(amountIn, [
    addressFrom, 
    addressTo, 
    ]
  );

  console.log(amountsOut)

  // convert amount out - decimals
  const contractToken2 = new ethers.Contract(addressTo, erc20ABI, provider)
  const decimals2 = await contractToken2.decimals();

  const amountOutHuman = ethers.formatUnits(amountsOut[1].toString(), decimals2);

  // Log amount in and amount out. V6 is great bc it doesn't give the hex code
  console.log(amountIn)
  console.log(amountOutHuman)

};

const amountInHuman = "500";
getPrices(amountInHuman);


