import Categories from "./subcomponents/Categories"
import PaySide from "./PaySide"
import Items from "./subcomponents/Items"
import styles from '../styles/homepage.module.css'

export default function HomePage(){
    return(
        <div className={styles.homepage}>
       <Categories/>
       <PaySide/>
       <Items/>
        </div>


    )
}