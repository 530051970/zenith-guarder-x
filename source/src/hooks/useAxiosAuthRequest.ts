import axios from 'axios';
import { useContext } from 'react';
import ConfigContext from '@/context/config-context';
import { API_HOST, IS_DEV } from '@/common/const';

const useAxiosAuthRequest = () => {
  const config = useContext(ConfigContext);
  const sendRequest = async ({
    url = '',
    method = 'get',
    data = null,
    headers = {},
    params = {},
  }: {
    url: string;
    method: 'get' | 'post' | 'put' | 'delete';
    data?: any;
    headers?: any;
    params?: any;
  }) => {
    try {
      // 根据环境动态构建请求URL
      const requestUrl = IS_DEV 
        ? `${API_HOST}/${url}`  // 开发环境：使用代理，加/api前缀
        : `/api/${url}`;  // 生产环境：使用/api前缀，让nginx处理反向代理
      
      // 调试日志
      console.log('Environment:', process.env.NODE_ENV);
      console.log('IS_DEV:', IS_DEV);
      console.log('Request URL:', requestUrl);
      
      const response = await axios({
        method: method,
        url: requestUrl,
        data: data,
        params: params,
        headers: {
          ...headers
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  };
  return sendRequest;
};

export default useAxiosAuthRequest;
