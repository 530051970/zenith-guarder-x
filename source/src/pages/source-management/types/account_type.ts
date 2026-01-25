export const TYPE_COLUMN = {
  INSTANCE: 'sourceID',
  ACCOUNT: 'accountID',
  FRONT_OPERATE: 'front_operate',
};
export const SOURCE_COLUMN_LIST = [
  // { id: 'id', label: 'account:no', filter: true },
  { id: TYPE_COLUMN.INSTANCE, label: 'source:instance', filter: true },
  { id: 'engine_type', label: 'source:engine_type', filter: true },
  { id: 'provider', label: 'source:provider', filter: true },
  { id: TYPE_COLUMN.ACCOUNT, label: 'source:provider_account', filter: true },
  { id: 'region', label: 'source:region', filter: true },
  // { id: TYPE_COLUMN.STATUS, label: 'source:auth', filter: true },
  // {
  //   id: TYPE_COLUMN.S3_CONNECTION,
  //   label: 'source:s3OfTotal',
  //   filter: false,
  // },
  // {
  //   id: TYPE_COLUMN.RDS_CONNECTION,
  //   label: 'source:rdsOfTotal',
  //   filter: false,
  // },
  { id: TYPE_COLUMN.FRONT_OPERATE, label: 'source:operate', filter: false },
];
