import { render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import store from '../../store'
import App from './index'

test('renders the app header', () => {
  render(
    <Provider store={store}>
      <App />
    </Provider>,
  )
  expect(screen.getByText(/Todo List/i)).toBeInTheDocument()
})
