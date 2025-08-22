import React from 'react';
import {useForm} from 'react-hook-form';
import '../components/Projectday4.css';


interface FormData {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
    age: number;
    Nam: boolean;
    Nu: boolean;
}

const Projectday4: React.FC = () => {
    const { register, handleSubmit,watch } = useForm<FormData>();
    const [FormData, setFormData] = React.useState<FormData>({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        age: 0,
        Nam: false,
        Nu: false,
    });
    const onSubmit = (data: FormData) => {
        console.log(data);
        alert("Account created successfully");
    };
    

    const password = watch("password");
   


    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <label>
                Name:
                <input type="name" {...register('name', { required: true })} />
            </label>
            <label>
                Email:
                <input type="email" {...register('email', { required: true })} />
            </label>
            <label>
                Password:
                <input type="password" {...register('password', { required: true })} />
            </label>
            <label>
                Confirm Password:
                <input type="password" {...register('confirmPassword', { required: true })} />
            </label>
            <label>
                Age:
                <input type="number" {...register('age', { required: true, min: 0 })} />
            </label>
            <label>
                gender:
                 Nam<input type="checkbox" {...register('Nam')} />
                Nu<input type="checkbox" {...register('Nu')} />
               
            </label>
            <button type ="submit">Submit</button>
        </form>
    );

};

export default Projectday4;