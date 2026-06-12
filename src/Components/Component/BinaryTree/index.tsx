import { icons } from '@Assets';
import { Card, H, Modal } from '@Components';
import { useModal } from '@Hooks';
import { capitalizeFirstLetter, getDisplayDateFromMoment, getDisplayDateFromMomentByType, getMomentObjFromServer, getObjectFromArrayByKey, HDD_MMMM_YYYY_HH_MM_A, STATUS_LIST } from '@Utils';
import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Tree from 'react-d3-tree';
import { UncontrolledTooltip, PopoverBody, UncontrolledPopover, CardBody, CardTitle, Col, DropdownItem, DropdownMenu, DropdownToggle, Progress, Row, UncontrolledDropdown } from "reactstrap";

;

function BinaryTree({ orgChart }) {

  const [zoom, setZoom] = useState(1);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [tooltipOpen, setTooltipOpen] = useState(false);
  const model = useModal(false);
  const canvasWrapper = useRef<any>(null);
  const [modelNode, setModelNode] = useState<any>(null);


  /**
   * Zoom
   */
  const handleZoomChange = (event) => {
    setZoom(parseFloat(event.target.value));
  };


  const handlePopOver = useCallback((data) => {
    if (modelNode && modelNode.id === data.id) {
      setModelNode(null);
    } else {
      setModelNode(data);
    }
  }, [modelNode]);


  /**Render Node */
  const renderCustomNodeElement = ({ nodeDatum }) => {
    const isHovered = hoveredNode === nodeDatum;
    const nameText = isHovered ? nodeDatum.title : '';
    const toggle = () => setTooltipOpen(!tooltipOpen);
    const color = getObjectFromArrayByKey(STATUS_LIST, 'id', nodeDatum?.task_status)?.color

    const handlePopoverClose = () => {
      setModelNode(null);
    };

    return (
      <g>
        <foreignObject x={-30} y={-50} width={100} height={100} onMouseEnter={() => {
          setHoveredNode(nodeDatum)
          console.log("==========>",nodeDatum);
          
          toggle()
        }} onMouseLeave={() => {
          setHoveredNode(null)
          toggle()
        }}
          onClick={() => {
            // setModelNode(nodeDatum)
            // model.show()
            // childDisableHandler(nodeDatum)
            handlePopOver(nodeDatum)
          }}>
          <img
            id={`node-${nodeDatum?.id}`}
            alt={nodeDatum.title}
            src={nodeDatum.image ? nodeDatum.image : icons.advance}
            style={{
              width: '60%',
              height: '60%',
              objectFit: 'cover',
              borderRadius: 50,
              border: `4px solid ${color ? color : ''}`,
            }}
          />
          {nameText && (
            <UncontrolledTooltip placement="right" isOpen={tooltipOpen} target={`node-${nodeDatum?.id}`} toggle={toggle}>
              {nameText}
            </UncontrolledTooltip>
          )}
          {nodeDatum?.id === modelNode?.id && (
            <UncontrolledPopover
              placement="auto"
              target={`node-${nodeDatum?.id}`}
              isOpen={modelNode !== null}
              toggle={handlePopoverClose}
            >
              <PopoverBody>
                <div>
                  {modelNode?.name && <div className='mt-2'>
                    <H className="mb-0 text-uppercase text-muted" tag={"h6"} text={'TITLE :'} />
                    <h5>{modelNode?.name}</h5>
                  </div>
                  }

                  {modelNode?.description && <div className="mt-3">
                    <H tag={'h6'} className='mb-0 text-uppercase text-muted' text={'DESCRIPTION :'} />
                    <h5>{capitalizeFirstLetter(modelNode?.description)}</h5>
                  </div>}
                  {modelNode?.assigned_to?.name &&
                    <div className="mt-3">
                      <H tag={'h6'} className='mb-0 text-uppercase text-muted' text={'ASSIGNED TO :'} />
                      <h5>{modelNode?.assigned_to?.name}</h5>
                    </div>
                  }
                  {modelNode?.created_at && <div className='mt-3'>
                    <H className="mb-0 text-uppercase text-muted" tag={"h6"} text={'CREATED AT :'} />
                    <h5 className="text-uppercase ">{getDisplayDateFromMoment(getMomentObjFromServer(modelNode?.created_at))}</h5>
                  </div>}
                  <div className="row mt-3">
                    {modelNode?.eta_time && <div className="col">
                      <H className="mb-0 text-uppercase text-muted" tag={"h6"} text={'ETA :'} />
                      <h5 className="text-uppercase">{getDisplayDateFromMomentByType(HDD_MMMM_YYYY_HH_MM_A, getMomentObjFromServer(modelNode?.eta_time))}</h5>
                    </div>}
                  </div>
                </div>
                {/* <p className="mt-3 mb-0 text-sm" style={{ cursor: 'pointer' }} >
                  <a
                    className="font-weight-600"
                    onClick={(e) => e.stopPropagation()}
                  >
                    See details
                  </a>
                </p> */}
              </PopoverBody>
            </UncontrolledPopover>
          )}
        </foreignObject>
      </g>
    );
  };


  const pathClassFunc = (link, node) => {
    let exist = ''
    if (link.target.data.color) {
      exist = `custom-path-color-${link.target.data.color}`;
    }
    return exist
  };

  const childDisableHandler = (data: any) => {
    const disableChildNodes = (node) => {
      node._children = node.children;
      node.children = null;
      if (node._children) {
        node._children.forEach(disableChildNodes);
      }
      if (node.parent) {
        node.parent.data._children = node.parent.data.children.filter(
          (child) => child.data.id !== node.data.id
        );
        node.parent.children = node.parent.data._children;
        node.parent.data.children = node.parent.data._children;
      }
    };
    const enableChildNodes = (node) => {
      if (node._children) {
        node.children = node._children;
        node._children = null;
        node.children.forEach(enableChildNodes);
      }
    };
    if (data) {
      if (data.children) {
        data.children.forEach(disableChildNodes);
      } else if (data._children) {
        data.children = data._children;
        data._children = null;
        data.children.forEach(enableChildNodes);
      }
    }
  };


  return (
    <div >
      <div id="chart" style={{ height: '90vh' }} ref={canvasWrapper}>
        <Tree
          data={orgChart}
          orientation="vertical"
          // nodeSize={{ x: 110, y: 150 }}
          translate={{ x: 550, y: 70 }}
          renderCustomNodeElement={renderCustomNodeElement}
          pathClassFunc={pathClassFunc}
          draggable={modelNode === null ? true : false}
          zoom={zoom}
          zoomable={false}
          scaleExtent={{ min: 0.5, max: 2 }}
        />
      </div>
      <div className='row mx-1 float-right'>
        <div className='col'>{'-'}</div>
        <input
          type="range"
          min="0.5"
          max="2"
          step="0.1"
          value={zoom}
          onChange={handleZoomChange}
        />
        <div className='col'>{'+'}</div>
      </div>
    </div>
  );
}
export { BinaryTree };