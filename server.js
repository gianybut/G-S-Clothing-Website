import express from 'express'
import cors from 'cors'
import bcryptjs from 'bcryptjs'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production'

// Middleware
app.use(cors())
app.use(express.json())

// In-memory database (replace with real DB in production)
let users = []
let orders = []
let userCarts = {} // Store user carts: { userId: [cartItems] }

// Helper functions
const generateToken = (userId) => {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' })
}

const verifyToken = (token) => {
  try {
    return jwt.verify(token, JWT_SECRET)
  } catch (error) {
    return null
  }
}

const findUserByEmail = (email) => {
  return users.find((u) => u.email === email)
}

const findUserById = (id) => {
  return users.find((u) => u.id === id)
}

// Routes

// 1. SIGNUP
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body

    // Validate input
    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({ error: 'All fields are required' })
    }

    // Check if user already exists
    if (findUserByEmail(email)) {
      return res.status(400).json({ error: 'Email already registered' })
    }

    // Hash password
    const hashedPassword = await bcryptjs.hash(password, 10)

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      firstName,
      lastName,
      email,
      password: hashedPassword,
      createdAt: new Date(),
    }

    users.push(newUser)

    // Generate token
    const token = generateToken(newUser.id)

    res.status(201).json({
      success: true,
      message: 'Account created successfully',
      token,
      user: {
        id: newUser.id,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        email: newUser.email,
      },
    })
  } catch (error) {
    console.error('Signup error:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

// 2. LOGIN
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' })
    }

    // Find user
    const user = findUserByEmail(email)
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' })
    }

    // Verify password
    const isPasswordValid = await bcryptjs.compare(password, user.password)
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid email or password' })
    }

    // Generate token
    const token = generateToken(user.id)

    res.json({
      success: true,
      message: 'Logged in successfully',
      token,
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      },
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

// 3. GET CURRENT USER
app.get('/api/auth/me', (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      return res.status(401).json({ error: 'No token provided' })
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      return res.status(401).json({ error: 'Invalid token' })
    }

    const user = findUserById(decoded.userId)
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    res.json({
      success: true,
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      },
    })
  } catch (error) {
    console.error('Get user error:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

// 4. CREATE ORDER
app.post('/api/orders', (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      return res.status(401).json({ error: 'Authentication required' })
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      return res.status(401).json({ error: 'Invalid token' })
    }

    const { items, total, shippingAddress } = req.body

    const newOrder = {
      id: Date.now().toString(),
      userId: decoded.userId,
      items,
      total,
      shippingAddress,
      status: 'pending',
      createdAt: new Date(),
    }

    orders.push(newOrder)

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      order: newOrder,
    })
  } catch (error) {
    console.error('Create order error:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

// 5. GET USER ORDERS
app.get('/api/orders', (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      return res.status(401).json({ error: 'Authentication required' })
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      return res.status(401).json({ error: 'Invalid token' })
    }

    const userOrders = orders.filter((o) => o.userId === decoded.userId)

    res.json({
      success: true,
      orders: userOrders,
    })
  } catch (error) {
    console.error('Get orders error:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

// 6. LOGOUT
app.post('/api/auth/logout', (req, res) => {
  res.json({
    success: true,
    message: 'Logged out successfully',
  })
})

// 7. GET USER CART
app.get('/api/cart', (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      return res.status(401).json({ error: 'Authentication required' })
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      return res.status(401).json({ error: 'Invalid token' })
    }

    const userCart = userCarts[decoded.userId] || []

    res.json({
      success: true,
      cart: userCart,
    })
  } catch (error) {
    console.error('Get cart error:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

// 8. SAVE USER CART
app.post('/api/cart', (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]
    const { cartItems } = req.body

    if (!token) {
      return res.status(401).json({ error: 'Authentication required' })
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      return res.status(401).json({ error: 'Invalid token' })
    }

    // Save cart for this user
    userCarts[decoded.userId] = cartItems

    res.json({
      success: true,
      message: 'Cart saved successfully',
      cart: cartItems,
    })
  } catch (error) {
    console.error('Save cart error:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

// 9. CLEAR USER CART
app.delete('/api/cart', (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      return res.status(401).json({ error: 'Authentication required' })
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      return res.status(401).json({ error: 'Invalid token' })
    }

    // Clear cart for this user
    userCarts[decoded.userId] = []

    res.json({
      success: true,
      message: 'Cart cleared successfully',
    })
  } catch (error) {
    console.error('Clear cart error:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' })
})

app.listen(PORT, () => {
  console.log(`✓ Server running on http://localhost:${PORT}`)
  console.log(`✓ CORS enabled`)
  console.log(`✓ Ready for authentication & user carts`)
})
