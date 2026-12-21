import styles from './ScreenDescription.module.scss'

type ScreenDescription = {
    description: string;
}

const ScreenDescription = ({ description }: ScreenDescription) => {
  return (
    <p className={styles.screenDescription}>{description}</p>
  )
}

export default ScreenDescription