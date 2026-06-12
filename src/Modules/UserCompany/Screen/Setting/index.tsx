
import { BrandSector, Department, Designation, Shifts, Tag, TaskGroup, ManageProductionFloor } from '@Modules'

function Setting() {
  return (
    <div className='m-3'>
      <div className='row'>
        <div className='col-6'>
          <Tag />
          <div className='mt--3'><Designation /></div>
          <TaskGroup />
          <ManageProductionFloor />

        </div>
        <div className='col-6 ml--2'>
          <BrandSector />
          <Department />
          <Shifts />

        </div>

      </div>

    </div>
  )
}

export { Setting }