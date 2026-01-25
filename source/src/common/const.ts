export const ZH_LANGUAGE_LIST = ['zh', 'zh-cn', 'zh_CN', 'zh-CN'];
export const EN_LANGUAGE_LIST = ['en', 'en-US', 'en_UK'];
export const ZH_TEXT = '简体中文';
export const EN_TEXT = 'English(US)';
export const EN_LANG = 'en';
export const ZH_LANG = 'zh';
export const LANGUAGE_ITEMS = [
  { id: EN_LANG, text: EN_TEXT },
  { id: ZH_LANG, text: ZH_TEXT },
];

export const TOKEN = "token"
export const USER = "user"
export const USER_DETAIL = "user_detail"
export const BUILTIN_COGNITO = "build_in_cognito"
export const API_URL = "api_url"
export const OIDC_STORAGE = "oidc"
export const OIDC_REDIRECT_URL = "oidc_uri"
export const PROVIDER = "provider"
export const CLIENT_ID = "client_id"
export const REFRESH_TOKEN = "refresh_token"
export const AUTO_LOGOUT_TIME = 15 * 60 * 1000
export const OIDC_PREFIX = "oidc"
export const OIDC_PROVIDER = {
  AUTHING: "authing",
  COGNITO: "cognito",
  OKTA: "okta",
  AZURE: "azure",
  GITHUB: "github",
  GOOGLE: "google",
  FACEBOOK: "facebook",
}

export const ROUTES = {
    Login: '/login',
    FindPWD: '/find-password',
    Register: '/create-account',
    ChangePWD: '/change-password',
    LoginCallback: '/signin',
    Home: '/',
    SourceManagement: '/source-management',
    DataTemplate: '/data-template',
    DataJob: '/data-job',
    TaskReport: '/task-report',
    Catalog: '/catalog',
    ManageIdentifier: '/manage-identifier',
    AIConfig: '/ai-config',
    TemplateIdentifiers: '/template-identifiers',
    DataSource: '/data-source',
    AddOOS: '/oos',
    DataSourceConnection: '/data-source-connection',
    Account: '/account',
    CreateIdentifiers: '/identifiers',
    GlueJob: '/glue-job',
    CreateJob: '/create-job',
  };

  export const IDENTIFIER_COLUMN_LIST = [
    {
      id: 'name',
      label: 'table.label.dataIdentifierName',
      filter: true,
      sortingField: 'name',
    },
    {
      id: 'description',
      label: 'table.label.description',
      filter: true,
    },
    {
      id: 'category',
      label: 'table.label.category',
      filter: true,
    },
    {
      id: 'label',
      label: 'table.label.identifierLabel',
      filter: true,
    },
  ];

  export type AlertType = 'error' | 'warning' | 'info' | 'success';

  export const COMMON_ALERT_TYPE = {
    Success: 'success',
    Error: 'error',
    Warning: 'warning',
    Info: 'info',
  };
  
  export interface COMMON_ALERT_PROPS {
    alertTxt: string;
    alertType: AlertType;
  }

  export const LOGIN_TYPE = {
    OIDC: "oidc",
    SNS: "sns",
  };
  export const PRIVARY_TYPE = {
    ContainsPII: 'Contain-PII',
    NonPII: 'Non-PII',
  };

  export const PRIVARY_TYPE_DATA = {
    ContainsPII: '1',
    NonPII: '0',
  };
  
  export const PRIVARY_TYPE_INT_DATA = {
    '-1': 'N/A',
    [PRIVARY_TYPE_DATA.NonPII]: PRIVARY_TYPE.NonPII,
    [PRIVARY_TYPE_DATA.ContainsPII]: PRIVARY_TYPE.ContainsPII,
    [PRIVARY_TYPE.ContainsPII]: PRIVARY_TYPE_DATA.ContainsPII,
    [PRIVARY_TYPE.NonPII]: PRIVARY_TYPE_DATA.NonPII,
    'N/A': '-1',
  };

  export const TABLE_NAME = {
    SOURCE_S3_BUCKET: 'source_s3_bucket',
    SOURCE_ACCOUNT: 'source_account',
    SOURCE_RDS_INSTANCE: 'source_rds_instance',
    DISCOVERY_JOB: 'discovery_job',
    DISCOVERY_JOB_DATABASE: 'discovery_job_database',
    CATALOG_TABLE_LEVEL_CLASSIFICATION: 'catalog_table_level_classification',
    CATALOG_DATABASE_LEVEL_CLASSIFICATION:
      'catalog_database_level_classification',
    TEMPLATE_IDENTIFIER: 'template_identifier',
    TEMPLATE_MAPPING: 'template_mapping',
  };

  export const COLUMN_OBJECT_STR = {
    DataIdent: 'dataIdent',
    Folders: 'folders',
    FolderName: 'table_name',
    Tables: 'tables',
    Privacy: 'privacy',
    Schema: 'schema',
    Classifiedby: 'classifiedby',
    Identifier: 'identifier',
    Identifiers: 'identifiers',
    DatabaseName: 'database_name',
    SampleObjects: 'sampleObjects',
    DataPreview: 'dataPreview',
    Size: 'size_key',
    ObjectCount: 'object_count',
    LastModifyBy: 'modify_by',
    LastModifyAt: 'modify_time',
    Objects: 'objects',
    TableCount: 'table_count',
    ColumnCount: 'column_count',
    RowCount: 'row_count',
    IdentifierScore: 'identifier_score',
    BucketProperties: 'bucketProperties',
    AccountId: 'account_id',
    Labels: 'labels',
    Comments: 'comments',
    Category: 'category',
    IdentifierLabel: 'ident_label',
  };

  export interface ColumnList {
    id: string;
    label: string;
    sortingField?: any;
    filter: boolean;
  }

  export interface ResourcesFilterProps {
    totalCount?: number;
    columnList?: Array<ColumnList>;
    className?: string;
    tableName?: string;
    query: any;
    setQuery: any;
    filteringPlaceholder?: string;
    isFreeText?: boolean;
  }

  export const MODE = "mode";

  export const API_HOST = process.env.NODE_ENV === 'development' 
    ? "http://localhost:8080"  // 开发环境：完整URL（用于其他hook）
    : "";  // 生产环境：空字符串，因为使用相对路径

  export const IS_DEV = process.env.NODE_ENV === 'development';