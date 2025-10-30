import { Button } from "./components/Button"
import { Icon } from "./components/Icon"
import { Input } from "./components/Input"
import DeleteIcon from './assets/icons/delete.svg?react'
import PersonIcon from './assets/icons/person.svg?react'
import { Schedule } from "./components/Schedule"
import { Text } from "./components/Text"

export function App() {
  return (
    <div className='bg-gray-800 flex flex-col gap-2 pl-2.5'>
      <Button >Agendar</Button>
      <Input placeholder="Nome do cliente" size='sm' arrow />
      <Icon svg={DeleteIcon} button />
      <Schedule as="div" />
      <Text variant='lg'>Agende um atendimento</Text>
      <Text variant='md'>Consulte os seus cortes de cabelo agendados por dia</Text>
      <Text variant='sm'>Ryan Donwart</Text>
    </div>
  )
}
