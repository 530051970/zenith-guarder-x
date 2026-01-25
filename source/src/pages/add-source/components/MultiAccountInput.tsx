// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: MIT-0
import React, { useContext, useEffect, useState } from 'react';
import { Autosuggest, AttributeEditor, Input } from '@cloudscape-design/components';
import { DataSourceContext } from 'context/data-source/data-source-context';
import { List } from 'lodash';
type AccountType = {
  accountId: string
  accessKey: string
  secretKey: string
};
export default function MultiAccountInput({ readOnlyWithErrors = false }) {
  const {dataSource, dispatch} = useContext(DataSourceContext)
  const [itemDetail, setItemDetail] = useState({
    accountId:'',
    accessKey:'',
    secretKey:''
  })
  // const [errorCount, setErrorCount] = useState(0)
  // let errorCount = 0
  const [items, setItems] = useState(dataSource.data.cloudAccountSource.cloudAccountInfos as AccountType[])
  const [removable, setRemovable] = useState(false);
  // const [items, setItems] = useState([
  //   { account: '12321312312', AK: 'RYUGHGIIO', SK: },
  // ]);

//   useEffect(()=>{
//     // if(checkURLPattern(items[0])!==''){
//       // dispatch({type: 'ADD_ERROR', payload: errorCount})
//       // console.log("最新的datasource：",dataSource)
//     // }
//  },[])

  useEffect(()=>{
    let hasError = false
    for (let i = 0; i < items.length; i++) {
     if (items[i].accessKey === '' || items[i].accountId === '' || items[i].secretKey === '') {
       hasError = true  
       break;                   
     }
    }
    dispatch({type: 'HAS_ERROR', payload: hasError})
    if(!hasError){
       dispatch({type: 'UPDATE_ACCOUNTS', payload: items})
    }
    //  console.log("最新的datasource：",dataSource)
  },[items, itemDetail])

  // useEffect(()=>{
  //   console.log("最新的datasource：",dataSource)
  // })

  
  const definitions = [
    {
      label: '账号ID',
      errorText: (item:any, index: any) => {
        console.log("key is:",item)
        return  item.accountId===''?'账号ID不能为空':''
      },
      control: (item:any, index:any) => {
        return (
          <Input      
            placeholder=""
            value={item.accountId}
            onChange={getOnChangeAccountID(item, index)}
          />
        );
      },
    },
    {
      label: '密钥（AK）',
      errorText: (item:any, index: any) => {
        console.log("key is:",item)
        return  item.accessKey===''?'密钥不能为空':''
      },
      control: (item: any, index: any) => {
        return (
          <Input
            placeholder=""
            value={item.accessKey}
            onChange={getOnChangeAK(item, index)}
          />
        );
      },
    },
    {
      label: '签名（SK）',
      errorText: (item:any, index: any) => {
        console.log("key is:",item)
        return  item.secretKey===''?'签名不能为空':''
      },
      control: (item: any, index: any) => {
        return (
          <Input
            placeholder=""
            value={item.secretKey}
            onChange={getOnChangeSK(item, index)}
          />
        );
      },
    },
  ];

  const onAddHeaderButtonClickHandler = () => {    
    setItems([...items,{
            accountId:'',
      accessKey:'',
      secretKey:''
    }])
    // !readOnlyWithErrors && dispatch({type: 'UPDATE_JDBC_URLS', payload: [...items, '']});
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
    setItems(itemsCopy)
    // dispatch({type: 'UPDATE_JDBC_URLS', payload: itemsCopy});
  };

  const getOnChangeAccountID = (item:any, index:any):any => {
    // console.log("hha")
    if (readOnlyWithErrors) {
      return () => {
        /*noop*/
      };
    }

    return ({ detail }:{detail:any}) => {
      let temp_item:AccountType = items[index]
      temp_item={...temp_item,accountId:detail.value}
      setItems(prev=>{
        return [
          ...prev.slice(0, index),
          temp_item,
          ...prev.slice(index+1)
        ]
      })
      setItemDetail({...itemDetail,accountId:detail.value})
    };
  };

  const getOnChangeAK = (item:any, index:any):any => {
    // console.log("hha")
    if (readOnlyWithErrors) {
      return () => {
        /*noop*/
      };
    }

    return ({ detail }:{detail:any}) => {
      let temp_item:AccountType = items[index]
      temp_item={...temp_item,accessKey:detail.value}
      setItems(prev=>{
        return [
          ...prev.slice(0, index),
          temp_item,
          ...prev.slice(index+1)
        ]
      })
      setItemDetail({...itemDetail,accessKey:detail.value})
    };
  };

  const getOnChangeSK = (item:any, index:any):any => {
    // console.log("hha")
    if (readOnlyWithErrors) {
      return () => {
        /*noop*/
      };
    }

    return ({ detail }:{detail:any}) => {
      let temp_item:AccountType = items[index]
      temp_item={...temp_item,secretKey:detail.value}
      setItems(prev=>{
        return [
          ...prev.slice(0, index),
          temp_item,
          ...prev.slice(index+1)
        ]
      })
      setItemDetail({...itemDetail,secretKey:detail.value})
    };
  };

  // const getOnChangeAccountHandler = (item:any, index:any):any => {
  //   console.log("hha")
  //   if (readOnlyWithErrors) {
  //     return () => {
  //       /*noop*/
  //     };
  //   }

  //   return ({ detail }:{detail:any}) => {
  //     const temp_items = items
  //     temp_items[index].accountId=detail.value
  //     setItems(temp_items)
  //     // console.log(index, detail)
  //     // const itemsCopy = items.slice();
  //     // itemsCopy.splice(index, 1, detail.value);
  //     // dispatch({type: 'UPDATE_JDBC_URLS', payload: itemsCopy});
  //   };
  // };

  // useEffect(()=>{
  //   console.log("最新的datasource：",dataSource)
  // },[dataSource.data.individual.urlList])

  return (
    <AttributeEditor
      isItemRemovable={()=>removable}
      removeButtonText="移除"
      addButtonText="添加新账号"
      empty="No headers associated with the resource."
      definition={definitions}
      onAddButtonClick={onAddHeaderButtonClickHandler}
      onRemoveButtonClick={onRemoveHeaderButtonClickHandler}
      items={items}
    />
  );
}
