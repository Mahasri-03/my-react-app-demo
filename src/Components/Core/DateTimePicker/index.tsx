
import { DateTimePickerProps } from './interfaces';
import ReactDatetime from "react-datetime";
import { FormGroup } from 'reactstrap';
import { InputHeading } from '@Components'
import { Moment, isMoment } from 'moment'
import { useEffect, useState, useRef } from 'react';
import moment from 'moment';

function DateTimePicker({ id, heading, placeholder, initialValue, value, type = 'date', disableFuture = false, format = "", onChange, ...rest }: DateTimePickerProps) {

    const currentDate = moment();
    const currentDate1 = moment().subtract(1, 'day')
    const disableDt = disableFuture
        ? (current: any) => current.isAfter(currentDate1, 'day')
        : (current: any) => current.isBefore(currentDate, 'day');


    const [defaultValue, setDefaultValue] = useState(value)
    const dateInputElement = useRef<any>(null);

    useEffect(() => {
        setDefaultValue(value)
    }, [value])

    console.log(value + '===');


    return (
        <FormGroup>
            {heading && <InputHeading id={id} heading={heading} />}
            <ReactDatetime
                key={'id_' + defaultValue}
                {...rest}
                inputProps={
                    {
                        placeholder: placeholder,
                    }
                }
                dateFormat={type !== 'time' && 'DD MMM YYYY'}
                timeFormat={type !== 'date' && 'hh:mm A'}
                value={defaultValue ? defaultValue : ''}
                onChange={
                    (date: Moment | string) => {
                        if (onChange) {

                            if (isMoment(date)) {
                                onChange(date.format(format).toString())
                            }
                            else {
                                onChange(date)
                            }
                        }
                    }
                }
                // isValidDate={disableDt}

            />
        </FormGroup >
    )
}

export { DateTimePicker };
export type { DateTimePickerProps };