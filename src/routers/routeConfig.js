import React from 'react';

import Home from '@/pages/home/';
import HashRate from '@/pages/hash-rate';
import Login from '@/pages/login';
import Topup from '@/pages/topup';
import Profile from '@/pages/profile';


export const routes = [
    {
        path: '/',
        element: React.createElement(Home),
        title: 'Home',
    },
    {
        path: '/hash-rate',
        element: React.createElement(HashRate),
        title: '$BTC Hash Rate',
    },
    {
        path: '/login',
        element: React.createElement(Login),
        title: 'Login',
    },
    {
        path: '/account',
        element: React.createElement(Profile),
        title: 'Account',
    },
    {
        path: '/topup',
        element: React.createElement(Topup),
        title: 'Top Up',
    },
];
