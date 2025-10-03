import React from 'react';
import { Outlet } from 'react-router';

const root = () => {
    return (
        <div>
           <header></header> 
           <Outlet></Outlet>
        </div>
    );
};

export default root;