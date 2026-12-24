import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import PostList from './pages/PostList.jsx';
import NewPost from './pages/NewPost.jsx';
import EditPost from './pages/EditPost.jsx';
import Comments from './pages/Comments.jsx';
import './index.css';
import App from './App.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
     { index: true, element: <PostList />},
     { path: '/posts/new', element: <NewPost />},
     { path: '/posts/:id/edit', element: <EditPost />},
     { path: '/posts/:id/comments', element: <Comments />}
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
