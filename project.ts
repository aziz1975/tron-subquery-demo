import {
  EthereumDatasourceKind,
  EthereumHandlerKind,
  EthereumProject,
} from "@subql/types-ethereum";

const startBlock = Number.parseInt(process.env.START_BLOCK ?? "82446000", 10);
const endpoint =
  process.env.TRON_RPC_ENDPOINT ??
  "https://docs-demo.tron-mainnet.quiknode.pro/jsonrpc";

const project: EthereumProject = {
  specVersion: "1.0.0",
  version: "0.1.0",
  name: "tron-subquery-demo",
  description: "Indexes TRON USDT TRC20 Transfer events through TronGrid JSON-RPC.",
  runner: {
    node: {
      name: "@subql/node-ethereum",
      version: ">=6.0.0",
    },
    query: {
      name: "@subql/query",
      version: "*",
    },
  },
  schema: {
    file: "./schema.graphql",
  },
  network: {
    chainId: "728126428",
    endpoint: [endpoint],
  },
  dataSources: [
    {
      kind: EthereumDatasourceKind.Runtime,
      startBlock,
      options: {
        abi: "trc20",
        address: "0xa614f803b6fd780986a42c78ec9c7f77e6ded13c",
      },
      assets: new Map([["trc20", { file: "./abis/trc20.abi.json" }]]),
      mapping: {
        file: "./dist/index.js",
        handlers: [
          {
            kind: EthereumHandlerKind.Event,
            handler: "handleTransfer",
            filter: {
              topics: [
                "Transfer(address indexed from, address indexed to, uint256 value)",
              ],
            },
          },
        ],
      },
    },
  ],
  repository: "",
};

export default project;
