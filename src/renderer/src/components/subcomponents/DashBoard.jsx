// src/components/Dashboard.js
import React from 'react';
import { useCategories } from '../../utility/useCategoriesHook';
import styles from '../../styles/dashboard.module.css'
import SalesChart from './SalesChart';

const Dashboard = () => {
    const salesData = useCategories();

    return (
        <div>
          <div className={styles.nav}>
              <h1>إحصائيات البيع</h1>
          </div>
            <SalesChart data={salesData} />
        </div>
    );
};

export default Dashboard;
