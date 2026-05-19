import { useState } from 'react'
import { ItemsProvider } from './utility/ItemsContext.jsx'
import { CategoryProvider } from './utility/CategoryContext.jsx'
import { DisplayProvider } from './utility/DisplayContext.jsx'
import { ClickedItemProvider } from './utility/ClickedItemContext.jsx'
import { SortProvider } from './utility/SortContext.jsx'
import { SearchProvider } from './utility/SearchContext.jsx'
import { UpdateProvider } from './utility/UpdateContext.jsx'
import { DollarProvider } from './utility/DollarContext.jsx'
import Header from './components/Header'
import HomePage from './components/HomePage'
import CreateProduct from './components/CreateProduct'
import CreateCategory from './components/CreateCategory'
import './App.css'
import Inventory from './components/Inventory.jsx'
import DashBoard from './components/subcomponents/DashBoard.jsx'
import { Toaster } from 'react-hot-toast'

function App() {
  const [currentComponent, setCurrentComponent] = useState('')

  const renderComponent = () => {
    switch (currentComponent) {
      case 'CreateProduct':
        return <CreateProduct />
      case 'CreateCategory':
        return <CreateCategory />
      case 'Inventory':
        return <Inventory />
      case 'DashBoard':
        return <DashBoard />
      case 'HomePage':
      default:
        return <HomePage />
    }
  }

  const handleShowCreateProduct = () => {
    setCurrentComponent('CreateProduct')
  }

  const handleShowCreateCategory = () => {
    setCurrentComponent('CreateCategory')
  }
  const handleShowInventory = () => {
    setCurrentComponent('Inventory')
  }

  const handleShowHomePage = () => {
    setCurrentComponent('HomePage')
  }

  const handleShowDashBoard = () => {
    setCurrentComponent('DashBoard')
  }

  return (
  <DollarProvider>
    <UpdateProvider>
      <ItemsProvider>
        <CategoryProvider>
          <DisplayProvider>
            <ClickedItemProvider>
              <SortProvider>
                <SearchProvider>
                  <div className="App">
                    <Header
                      onShowCreateProduct={handleShowCreateProduct}
                      onShowCreateCategory={handleShowCreateCategory}
                      onShowHomePage={handleShowHomePage}
                      onShowInventory={handleShowInventory}
                      onShowDashBoard={handleShowDashBoard}
                    />
                    <Toaster />
                    {renderComponent()}
                  </div>
                </SearchProvider>
              </SortProvider>
            </ClickedItemProvider>
          </DisplayProvider>
        </CategoryProvider>
      </ItemsProvider>
    </UpdateProvider>
   </DollarProvider>
  )
}

export default App
