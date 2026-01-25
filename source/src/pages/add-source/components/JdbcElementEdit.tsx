// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: MIT-0
import React, { useContext, useEffect, useState } from 'react';
import { Autosuggest, AttributeEditor } from '@cloudscape-design/components';
import { DataSourceContext } from 'context/data-source/data-source-context';
import { List } from 'lodash';

export default function JdbcElementEdit({ readOnlyWithErrors = false }) {
  const {dataSource, dispatch} = useContext(DataSourceContext)
  // const [errorCount, setErrorCount] = useState(0)
  // let errorCount = 0
  const items = dataSource.data.individualSource.urlList as string[]
  // const [definitions, setDefinitions] = useState()
  const [removable, setRemovable] = useState(false);

  const definitions = [
    {
      label: 'URL',
      errorText: (item:string, index: number) => {
        return  checkURLPattern(item)

      },
      control: (item:any,index: number) => {
        return (
          <Autosuggest
            clearAriaLabel="清空"
            options={[
                { value: "jdbc:mysql://" },
                { value: "jdbc:oracle://" },
                { value: "jdbc:sqlserver://" },
                { value: "jdbc:postgresql://" }
              ]}
            onChange={getOnChangeHandler(item, index)}
            value={item}
            enteredTextLabel={value => `Use: "${value}"`}
          />
        );
      },
    },
  ]

  useEffect(()=>{
      console.log("definitions is :",definitions)
      // setHasRendered(true)
    // if(checkURLPattern(items[0])!==''){
      // errorCount++
      // definitions[0].errorText = ()=>{return 'initial'}
      // dispatch({type: 'ADD_ERROR', payload: errorCount})
      // setDefinitions()
      // console.log("最新的datasource：",dataSource)
    // }
 },[])

  useEffect(()=>{
     let hasError = false
     for (let i = 0; i < items.length; i++) {
      if (checkURLPattern(items[i])!=='') {
        hasError = true  
        break;                   
      }
     }
     dispatch({type: 'HAS_ERROR', payload: hasError})
  },[items])

  // useEffect(()=>{
  //   if(hasRendered){
  //     console.log('')
  //   }else{
  //     // definitions[0].errorText=()=>{return ''}
  //     setHasRendered(true)
  //   }
  // },[hasRendered])


  const checkURLPattern = (url:string):string => {
    if(url==null || url==='') {
      // errorCount++
      // dispatch({type: 'ADD_ERROR', payload: errorCount})
      // dispatch({type: "ADD_ERROR", payload: true})
      return 'URL不能为空'
    }
    if(!url.startsWith('jdbc:mysql') && !url.startsWith('jdbc:oracle') && !url.startsWith('jdbc:sqlserver') && !url.startsWith('jdbc:postgresql')){
      // dispatch({type: "ADD_ERROR"})
      // errorCount++
      // dispatch({type: 'ADD_ERROR', payload: errorCount})
      return '平台暂不支持此类型数据库'
    }
    return ''
  }
  // const definitions = [
  //   {
  //     label: 'URL',
  //     errorText: (item:string, index: number) => {
  //       return  checkURLPattern(item)

  //     },
  //     control: (item:any,index: number) => {
  //       return (
  //         <Autosuggest
  //           clearAriaLabel="清空"
  //           options={[
  //               { value: "jdbc:mysql://" },
  //               { value: "jdbc:oracle://" },
  //               { value: "jdbc:sqlserver://" },
  //               { value: "jdbc:postgresql://" }
  //             ]}
  //           onChange={getOnChangeHandler(item, index)}
  //           value={item}
  //           enteredTextLabel={value => `Use: "${value}"`}
  //         />
  //       );
  //     },
  //   },
  // ];

  const onAddHeaderButtonClickHandler = () => {
    console.log(items)
    !readOnlyWithErrors && dispatch({type: 'UPDATE_JDBC_URLS', payload: [...items, '']});
    if(items.length > 0) {
        setRemovable(true)
    }
  };

  const onRemoveHeaderButtonClickHandler = ({ detail: { itemIndex } }:{detail: {itemIndex:any}}) => {
    if(items.length == 2) {
        setRemovable(false)
    }
    const itemsCopy = items.slice();
    itemsCopy.splice(itemIndex, 1);
    dispatch({type: 'UPDATE_JDBC_URLS', payload: itemsCopy});
  };

  const getOnChangeHandler = (item:any, index:any):any => {
    if (readOnlyWithErrors) {
      return () => {
        /*noop*/
      };
    }

    return ({ detail }:{detail:any}) => {
      console.log(index, detail)
      const itemsCopy = items.slice();
      itemsCopy.splice(index, 1, detail.value);
      dispatch({type: 'UPDATE_JDBC_URLS', payload: itemsCopy});
    };
  };

  // useEffect(()=>{
  //   console.log("最新的datasource：",dataSource)
  // },[dataSource.data.individual.urlList])

  return (
    <AttributeEditor
      isItemRemovable={()=>removable}
      removeButtonText="移除"
      addButtonText="添加新URL"
      empty="请删除多余的空白行"
      definition={definitions}
      onAddButtonClick={onAddHeaderButtonClickHandler}
      onRemoveButtonClick={onRemoveHeaderButtonClickHandler}
      items={items}
    />
  );
}
