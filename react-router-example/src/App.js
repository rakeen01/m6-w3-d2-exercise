import logo from './logo.svg';
import { BrowserRouter as Router, Routes, Route, Link, Outlet, useParams } from 'react-router-dom';
import './App.css';

function App() {
  return (
    <Router>
      <nav style={{ display: 'flex', gap: '10px' }}>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/posts">Blog</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/posts" element={<Posts />}>
          <Route index element={<PostLists />} />
          <Route path=":slug" element={<Post />} />
        </Route>
      </Routes>
    </Router>
  );
}
function Home() {
  return <div>
    <h2>Home View</h2>
    <p>Welcome to the home page</p>
  </div>;
}
function About() {
  return <div>
    <h2>About View</h2>
    <p>Welcome to the about page</p>
  </div>;
}

const BlogPosts = {
  1: {
    title: 'Blog Post 1',
    content: 'This is the content of blog post 1'
  },
  2: {
    title: 'Blog Post 2',
    content: 'This is the content of blog post 2'
  }
}

function Posts() {
  return <div>
    <h2>Blog Posts</h2>
    <Outlet />
  </div>
}

function Post() {
  const { slug } = useParams();
  const post = BlogPosts[slug];
  return <div>
    <h2>{post.title}</h2>
    <p>{post.content}</p>
  </div>
}

function PostLists() {
  return <ul>
    {Object.entries(BlogPosts).map(([slug, { title }]) => (
      <li key={slug}>
        <Link to={`/posts/${slug}`}>{title}</Link>
      </li>
    ))}
  </ul>
}
export default App;
