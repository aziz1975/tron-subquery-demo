import assert from "assert";
import { Transfer } from "../types";
import { TransferLog } from "../types/abi-interfaces/Trc20Abi";

const TOKEN_SYMBOL = "USDT";
const TOKEN_DECIMALS = 6;

function toTronHexAddress(address: string): string {
  const normalized = address.toLowerCase().replace(/^0x/, "");
  return `41${normalized}`;
}

export async function handleTransfer(log: TransferLog): Promise<void> {
  assert(log.args, "Transfer log args are missing");

  const id = `${log.transactionHash}-${log.logIndex}`;
  const transfer = Transfer.create({
    id,
    transactionHash: log.transactionHash,
    logIndex: Number(log.logIndex),
    blockHeight: BigInt(log.blockNumber),
    contractAddress: log.address,
    tokenSymbol: TOKEN_SYMBOL,
    tokenDecimals: TOKEN_DECIMALS,
    from: log.args.from,
    to: log.args.to,
    fromTronHex: toTronHexAddress(log.args.from),
    toTronHex: toTronHexAddress(log.args.to),
    value: log.args.value.toBigInt(),
  });

  await transfer.save();
}
