import { BinaryTree } from '@Components'
import React from 'react'
import { useSelector } from 'react-redux';

const Tree = () => {

  const { treeData } = useSelector(
    (state: any) => state.ProductReducer
  );

  console.log("===========>", treeData);

  const data = {
    "name": "72815287152121",
    "children": [
      {
        "name": "21212121212112",
        "children": [
          {
            "name": "2023, 00 21 - Shift C",
            "children": [
              {
                "name": "2023, 00 26 - Shift B",
                "children": [
                  {
                    "name": null,
                    "children": [
                      {
                        "name": null
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }

  return (
    <div>
      <BinaryTree orgChart={treeData && treeData.details} />
    </div >
  )
}

export { Tree }
