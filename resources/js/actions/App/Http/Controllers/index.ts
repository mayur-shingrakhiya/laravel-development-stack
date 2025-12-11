import Settings from './Settings'
import TransactionController from './TransactionController'

const Controllers = {
    Settings: Object.assign(Settings, Settings),
    TransactionController: Object.assign(TransactionController, TransactionController),
}

export default Controllers