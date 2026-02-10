import './index.css'
import {useEffect, useState} from 'react'
import {useParams} from 'react-router'

const BlogItemDetails = () => {
  const [blogItemDetails, setBlogItemDetails] = useState([])
  const params = useParams()
  const {id} = params
  const apiUrl = `https://apis.ccbp.in/blogs/${id}`
  console.log(params)
  useEffect(() => {
    const getBlogItemDetail = async () => {
      const response = await fetch(apiUrl)
      const fetchedData = await response.json()
      const formatData = {
        title: fetchedData.title,
        id: fetchedData.id,
        imageUrl: fetchedData.image_url,
        avatarUrl: fetchedData.avatar_url,
        author: fetchedData.author,
        topic: fetchedData.topic,
        content: fetchedData.content,
      }
      console.log(formatData)
      setBlogItemDetails(formatData)
    }

    getBlogItemDetail()
  }, [])
  const renderBlogItemDetails = () => {
    const {title, imageUrl, content, avatarUrl, author} = blogItemDetails

    return (
      <div className="blog-item-details-container">
        <h1 className="title">{title}</h1>
        <div className="author-details-container">
          <img className="avatar" src={avatarUrl} alt={author} />
          <span className="name">{author}</span>
        </div>
        <img className="blog-img" src={imageUrl} alt={title} />
        <p className="blog-content">{content}</p>
      </div>
    )
  }

  return <div className="blog-details-container">{renderBlogItemDetails()}</div>
}

export default BlogItemDetails
