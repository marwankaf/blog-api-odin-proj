import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import './index.css';
import App from './App.jsx';
import PostList from './pages/PostList.jsx';
import PostPage from './pages/postPage.jsx';
import Signup from './pages/Signup.jsx';
import Login from './pages/Login.jsx';
import EditPost from './pages/EditPost.jsx';
import NewPost from './pages/NewPost.jsx';
import MyPosts from './pages/MyPosts.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <PostList />},
      { path: '/posts/:id', element: <PostPage />},
      { path: 'signup', element: <Signup />},
      { path: 'login', element: <Login />},
      { path: 'my-posts', element: <MyPosts />},
      { path: 'posts/new', element: <NewPost />},
      { path: '/posts/:id/edit', element: <EditPost />},
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
