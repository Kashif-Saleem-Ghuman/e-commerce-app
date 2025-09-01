import Link from 'next/link'
import {Menu} from 'antd'
import { HomeOutlined, LoginOutlined, UserAddOutlined } from '@ant-design/icons'

export default function TopNav() {
  const items = [
    {
      key: 'home',
      icon: <HomeOutlined />,
      label: <Link href="/">Home</Link>
    },
    {
      key: 'login',
      icon: <LoginOutlined />,
      label: <Link href="/login">Login</Link>
    },
    {
      key: 'register',
      icon: <UserAddOutlined />,
      label: <Link href="/register">Register</Link>
    }
    
  ]

  return <Menu mode="horizontal" items={items} />
} 