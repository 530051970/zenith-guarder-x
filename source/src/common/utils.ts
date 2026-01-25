import moment from 'moment';
import jwtDecode from "jwt-decode"
import { EN_LANG, OIDC_PREFIX, OIDC_PROVIDER, OIDC_STORAGE, ZH_LANG, ZH_LANGUAGE_LIST } from '@/common/const';
import { Dispatch, SetStateAction } from 'react';
// import { Config } from '@/context/config-context';
// import { AlertType, BaseConfig } from '@/common/types';
import { decodeJwt } from 'jose';
import _ from 'lodash';
import { DependencyList, useEffect, useRef } from 'react';
import { AlertType } from '@/ts/common-alert/types';
import { CommonInfo } from '@/context/config-context';
//   import { AlertType } from '@/common/types';

declare global {
  interface Window {
    updatePageTitle: (lang: string) => void;
  }
}

export const TIME_FORMAT = 'YYYY-MM-DD HH:mm:ss';

export const CN_DOC_LINK =
  'https://awslabs.github.io/sensitive-data-protection-on-aws/zh';
export const EN_DOC_LINK =
  'https://awslabs.github.io/sensitive-data-protection-on-aws/en';

export const alertMsg = (alertTxt: string, alertType: AlertType = 'error') => {
  const patchEvent = new CustomEvent('showAlertMsg', {
    detail: {
      alertTxt,
      alertType,
    },
  });
  window.dispatchEvent(patchEvent);
};

export const formatTime = (timeStr: string | number) => {
  if (!timeStr) {
    return '-';
  }
  return moment(timeStr).format(TIME_FORMAT);
};

export const isValidJson = (str: string) => {
  try {
    JSON.parse(str);
    return true;
  } catch (e) {
    return false;
  }
};

const nameTagAllowedPattern = /^[a-zA-Z0-9-_]+$/;
export const validateNameTagString = (input: string): boolean => {
  if (input && !nameTagAllowedPattern.test(input)) {
    return false;
  }
  return true;
};

export const hasPrefixKeyInLocalStorage = (prefix: string): boolean =>{
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key?.startsWith(prefix)) {
      return true;
    }
  }
  return false;
}

export const getCredentialsFromLocalStorage = () => {
  const oidc = localStorage.getItem(OIDC_STORAGE)
  if (!oidc) return null
  const oidcRes = JSON.parse(oidc)
  const authToken = localStorage.getItem(`oidc.${oidcRes.provider}.${oidcRes.clientId}`)
  if(!authToken) return null
  return JSON.parse(authToken)    
}

export const getCredentials = () => {
  const oidcInfo = JSON.parse(localStorage.getItem(OIDC_STORAGE) || '')
  const credentials = localStorage.getItem(`oidc.${oidcInfo?.provider}.${oidcInfo?.clientId}`);
  if (!credentials) {
    return null;
  }
  return JSON.parse(credentials);
}

export const changeLanguage = (lang: string, setLang: Dispatch<SetStateAction<string>>, i18n: any) => {
  if (lang === EN_LANG) {
    setLang(ZH_LANG);
    i18n.changeLanguage(ZH_LANG);
    // Update page title
    if (typeof window !== 'undefined') {
      window.updatePageTitle('zh');
    }
  } else {
    setLang(EN_LANG);
    i18n.changeLanguage(EN_LANG);
    // Update page title
    if (typeof window !== 'undefined') {
      window.updatePageTitle('en');
    }
  }
};

export const removeKeysWithPrefix = (prefix: string) => {
  for (let i = localStorage.length - 1; i >= 0; i--) {
    const key = localStorage.key(i);
    if (key && key.startsWith(prefix)) {
      localStorage.removeItem(key);
    }
  }
}



// export const isChinaRegion = (config: CommonInfo | null) =>{
//   return !(config?.oidcRegion) || config?.oidcRegion?.startsWith('cn-')
// }

export const isTokenExpired = (): boolean => {
  const credentials = getCredentials();
  try {
    const decoded = jwtDecode<{ exp?: number }>(credentials.accessToken || credentials.access_token);
    if (!decoded.exp) return true;
    return decoded.exp * 1000 < Date.now();
  } catch (error) {
    console.error("Error decoding token:", error);
    return true;
  }
}

export const buildUrlParams = (params: Record<string, any>): string => {
  const urlParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      urlParams.append(key, typeof value === 'object' ? JSON.stringify(value) : String(value));
    }
  });
  return urlParams.toString();
}

// export const initialSSEConnection = (
//   path: string = '/stream',
//   requestContent: BaseConfig, 
//   onMessage: (data: any) => void,
//   onError: (err: any) => void
// ) => {
//   const params = buildUrlParams(requestContent);
//   return {
//     path,
//     params,
//     onMessage,
//     onError
//   };
// }

export const genHeaderOidcInfo =(config: CommonInfo | null)=>{
  const oidc = JSON.parse(localStorage.getItem(OIDC_STORAGE) || '')
  switch(oidc.provider){
    case OIDC_PROVIDER.AUTHING:
      return JSON.stringify({
        provider: oidc?.provider,
        clientId: oidc?.clientId,
        redirectUri: oidc?.redirectUri,
      })
    default:
      return JSON.stringify({
        provider: oidc?.provider,
        clientId: oidc?.oidcClientId,
        poolId: oidc?.oidcPoolId,
      })
  } 
}

export const getGroupName = () => {
  const oidc = JSON.parse(localStorage.getItem(OIDC_STORAGE) || '');
  if (oidc.provider === 'cognito') {
    const credentials = getCredentials();
    const claim = decodeJwt(credentials.idToken);
    return claim['cognito:groups'];
  }
  return ['Admin'];
};

/**
 * 解析 S3 URI，例如：
 * s3://my-bucket/documents/file.docx
 * => { bucket: 'my-bucket', key: 'documents/file.docx' }
 */
export const parseS3Uri = (s3Uri: string): { bucket: string; key: string } => {
  const match = s3Uri.match(/^s3:\/\/([^\/]+)\/(.+)$/);
  if (!match) {
    throw new Error(`Invalid S3 URI: ${s3Uri}`);
  }
  return {
    bucket: match[1],
    key: match[2],
  };
}

export const buildDocLink = (lang: string, url?: string) => {
    if (ZH_LANGUAGE_LIST.includes(lang)) {
      return CN_DOC_LINK + (url ?? '');
    }
    return EN_DOC_LINK + (url ?? '');
  };
  
  export const deepClone = (data: any) => {
    if (!data || typeof data !== 'object') {
      return data;
    }
    return _.cloneDeep(data);
  };
  
  export const formatSize = (size: string | number) => {
    if (!size) {
      return '-';
    }
    if (typeof size === 'string') {
      size = parseInt(size);
    }
    let result = '';
    if (size < 0.1 * 1024) {
      //小于0.1KB，则转化成B
      result = size.toFixed(1) + 'B';
    } else if (size < 0.1 * 1024 * 1024) {
      //小于0.1MB，则转化成KB
      result = (size / 1024).toFixed(1) + 'KB';
    } else if (size < 0.1 * 1024 * 1024 * 1024) {
      //小于0.1GB，则转化成MB
      result = (size / (1024 * 1024)).toFixed(1) + 'MB';
    } else {
      //其他转化成GB
      result = (size / (1024 * 1024 * 1024)).toFixed(1) + 'GB';
    }
  
    const resultStr = result + ''; //转成字符串
    const index = resultStr.indexOf('.'); //获取小数点处的索引
    const dou = resultStr.substr(index + 1, 2); //获取小数点后两位的值
    if (dou === '00') {
      //判断后两位是否为00，如果是则删除00
      return resultStr.substring(0, index) + resultStr.substr(index + 3, 2);
    }
    return result;
  };
  
  export const showHideSpinner = (isShow: boolean) => {
    const patchEvent = new CustomEvent('showSpinner', {
      detail: {
        isShow,
      },
    });
    window.dispatchEvent(patchEvent);
  };
  
  export const formatNumber = (num: number) => {
    const units = ['', 'K', 'M', 'B', 'T', 'Q'];
  
    for (let i = units.length - 1; i >= 0; i--) {
      const decimal = Math.pow(1000, i);
  
      if (num >= decimal) {
        return (num / decimal).toFixed(1).replace(/\.0$/, '') + units[i];
      }
    }
  
    return num.toString();
  };
  
  export const downloadFun = (content: BlobPart, filename: string) => {
    // 创建隐藏的可下载链接 A 标签
    const dom = document.createElement('a');
    dom.download = filename || '未命名文件';
    // 隐藏
    dom.style.display = 'none';
    // 将字符内容转换为成 blob 二进制
    const blob = new Blob([content]);
    // 创建对象 URL
    dom.href = URL.createObjectURL(blob);
    // 添加 A 标签到 DOM
    document.body.appendChild(dom);
    // 模拟触发点击
    dom.click();
    // 移除 A 标签
    document.body.removeChild(dom);
  };
  
  export const WEEK_CONFIG: any = {
    L: 'SAT',
    SUN: 'MON',
    MON: 'TUE',
    TUE: 'WED',
    WED: 'THU',
    THU: 'FRI',
    FRI: 'SAT',
    SAT: 'SUN',
  };
  
  export const SUB_WEEK_CONFIG: any = {
    SUN: 'SAT',
    MON: 'SUN',
    TUE: 'MON',
    WED: 'TUE',
    THU: 'WED',
    FRI: 'THU',
    SAT: 'FRI',
  };
  
  export const getCronData = (cron: string | undefined | null) => {
    if (!cron) {
      return '-';
    }
    const tempSchedule = cron.split(' ');
    const startHour =
      parseInt(tempSchedule[1]) >= 16
        ? parseInt(tempSchedule[1]) - 24
        : parseInt(tempSchedule[1]);
    if (tempSchedule[2] === '*' && tempSchedule[3] === '*') {
      return `By daily, start: ${
        startHour + 8 >= 10 ? startHour + 8 : '0' + (startHour + 8).toString()
      }:00`;
    }
    if (tempSchedule[2] === '?' && tempSchedule[3] === '*') {
      return `By weekly, start: ${WEEK_CONFIG[tempSchedule[4]]}`;
    }
    if (
      tempSchedule[2] === '*' &&
      tempSchedule[3] !== '*' &&
      tempSchedule[3] !== '?'
    ) {
      return `By monthly, start: ${
        tempSchedule[3] === 'L' ? '1' : parseInt(tempSchedule[3]) + 1
      }`;
    }
    if (
      tempSchedule[2] === '*' &&
      tempSchedule[3] !== '*' &&
      tempSchedule[3] === '?'
    ) {
      return `By daily, start: ${startHour + 8}h`;
    }
    return cron;
  };
  
  export const toJSON = (data: string) => {
    if (!data) {
      return null;
    }
    if (typeof data === 'string') {
      try {
        return JSON.parse(data);
      } catch {
        return { [data]: 1 };
      }
    }
    return data;
  };
  
  export const toJsonList = (data: string) => {
    if (!data) {
      return null;
    }
    if (typeof data === 'string') {
      try {
        return JSON.parse(data);
      } catch {
        return data.split(',');
      }
    }
    return data;
  };
  
  export const useDidUpdateEffect = (
    fn: () => void,
    inputs: DependencyList | undefined
  ) => {
    const didMountRef = useRef(false);
    useEffect(() => {
      if (didMountRef.current) fn();
      else didMountRef.current = true;
    }, inputs);
  };
  
  export const numberFormat = (value: { toString: () => string }) => {
    if (!value) return '0';
  
    // 获取整数部分的数字
    const intPart = Number(value).toFixed(0);
    // 将整数部分逢三一断
    const intPartFormat = intPart
      .toString()
      .replace(/(\d)(?=(?:\d{3})+$)/g, '$1,');
    // 预定义小数部分
    let floatPart = '.00';
    const value2Array = value.toString().split('.');
  
    // =2表示数据有小数位
    if (value2Array.length === 2) {
      floatPart = value2Array[1].toString(); // 拿到小数部分
      if (floatPart.length === 1) {
        // 补0
        return intPartFormat + '.' + floatPart + '0';
      } else {
        return intPartFormat + '.' + floatPart;
      }
    } else {
      return intPartFormat;
    }
  };
  