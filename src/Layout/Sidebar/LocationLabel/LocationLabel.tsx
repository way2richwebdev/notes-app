import styles from './LocationLabel.module.scss'

type LocationLabel = {
    label: string;
}

const LocationLabel = ({label}: LocationLabel) => {
  return (
    <div className={styles.locationLabel}>
        {label}
    </div>
  )
}

export default LocationLabel