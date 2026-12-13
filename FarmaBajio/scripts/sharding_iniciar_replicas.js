printjson(connect("mongodb://configsvr:27019/admin").adminCommand({
  replSetInitiate: { _id: "cfgrs", configsvr: true, members: [{ _id: 0, host: "configsvr:27019" }] }
}));

printjson(connect("mongodb://shard1:27018/admin").adminCommand({
  replSetInitiate: { _id: "shard1rs", members: [{ _id: 0, host: "shard1:27018" }] }
}));

printjson(connect("mongodb://shard2:27018/admin").adminCommand({
  replSetInitiate: { _id: "shard2rs", members: [{ _id: 0, host: "shard2:27018" }] }
}));
