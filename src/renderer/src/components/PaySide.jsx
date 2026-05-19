import Display from '../components/subcomponents/Display'
import Controller from '../components/subcomponents/Controller'
import styles from '../styles/paySide.module.css'
export default function PaySide(){
    return(
        <div className={styles.paySide}>
      <Display/>
      <Controller/>
      </div>
    )
}