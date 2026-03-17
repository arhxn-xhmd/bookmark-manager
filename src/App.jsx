import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import { AiFillFolderOpen } from "react-icons/ai";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { v4 as uuidv4 } from 'uuid';

function App() {

  const [sidebarDisplay, setSidebarDisplay] = useState('-left-full')
  const [display, setDisplay] = useState('hidden')

  const [name, setName] = useState('')
  const [url, setUrl] = useState('')
  const [category, setCategory] = useState('')
  const [desc, setDesc] = useState('')
  const [favorite, setFavorite] = useState(false)

  const [bookmarks, setBookmarks] = useState([])

  useEffect(() => {
    let bookmarkStr = localStorage.getItem("bookmarks")
    if (bookmarkStr) {
      setBookmarks(JSON.parse(bookmarkStr))
    }
  }, [])

  const saveToLS = (data) => {
    localStorage.setItem("bookmarks", JSON.stringify(data))
  }

  const showCategories = (sCategory) => {
    if (sCategory == 'favorites') {
      let bookmarkStr = localStorage.getItem("bookmarks")
      let allBookmarks = []
      if (bookmarkStr) {
        allBookmarks = JSON.parse(bookmarkStr)
      }
      const favBookmarks = allBookmarks.filter(bookmark => {
        return bookmark.favorite == true
      })
      setBookmarks(favBookmarks)
      toggleSidebar()

    } else if (sCategory == 'all') {
      let bookmarkStr = localStorage.getItem("bookmarks")
      if (bookmarkStr) {
        setBookmarks(JSON.parse(bookmarkStr))
      }
      toggleSidebar()
    } else {
      let bookmarkStr = localStorage.getItem("bookmarks")
      let allBookmarks = []
      if (bookmarkStr) {
        allBookmarks = JSON.parse(bookmarkStr)
      }
      const cBookmarks = allBookmarks.filter(bookmark => {
        return bookmark.category == sCategory
      })
      setBookmarks(cBookmarks)
      toggleSidebar()
    }
  }

  const toggleSidebar = () => {
    if (sidebarDisplay == '-left-full') {
      setSidebarDisplay('left-0')
    } else {
      setSidebarDisplay('-left-full')
    }
  } 

  const toggleDisplay = () => {
    if (display == 'hidden') {
      setDisplay('flex')
    } else {
      setDisplay('hidden')
    }

    setName('')
    setUrl('')
    setCategory('')
    setDesc('')
    setFavorite(false)
  }

  const handleName = (e) => {
    setName(e.target.value)
  }

  const handleUrl = (e) => {
    setUrl(e.target.value)
  }

  const handleCategory = (e) => {
    setCategory(e.target.value)
  }

  const handleDesc = (e) => {
    setDesc(e.target.value)
  }

  const handleFavorite = (e) => {
    setFavorite(!favorite)
  }

  const generateIcons = (url) => {
    return `https://www.google.com/s2/favicons?sz=64&domain=${url}`
  }

  const handleAdd = () => {

    let bg = ''
    let text = ''

    if (category === 'development') {
      bg = 'bg-blue-200'
      text = 'text-blue-600'
    }
    else if (category === 'learning') {
      bg = 'bg-green-200'
      text = 'text-green-600'
    }
    else if (category === 'entertainment') {
      bg = 'bg-red-200'
      text = 'text-red-600'
    }
    else if (category === 'tools') {
      bg = 'bg-pink-200'
      text = 'text-pink-600'
    }

    const newBookmarks = [
      { id: uuidv4(), name, url, category, desc, favorite, icon: generateIcons(url), text, bg },
      ...bookmarks
    ]

    setBookmarks(newBookmarks)
    toggleDisplay()
    saveToLS(newBookmarks)
  }

  const handleOpen = (url) => {
    window.open(url, '_blank')
  }

  const handleEdit = (e, id) => {
    let editBookmark = bookmarks.filter(bookmark => {
      return id == bookmark.id
    })
    toggleDisplay()
    setName(editBookmark[0].name)
    setUrl(editBookmark[0].url)
    setCategory(editBookmark[0].category)
    setDesc(editBookmark[0].desc)
    setFavorite(editBookmark[0].favorite)

    let nbookmarks = bookmarks.filter(bookmark => {
      return id !== bookmark.id
    })
    setBookmarks(nbookmarks)
    saveToLS(nbookmarks)
  }

  const handleDelete = (e, id) => {
    let nbookmarks = bookmarks.filter(bookmark => {
      return id !== bookmark.id
    })
    setBookmarks(nbookmarks)
    saveToLS(nbookmarks)
  }

  return (
    <>
      <Navbar func={toggleSidebar} sidebarDisplay={sidebarDisplay}/>

      <div className={`w-screen h-screen fixed top-0 left-0 bg-transparent ${display} items-center justify-center`}>
        <div className='w-80 border bg-white px-5 py-3 rounded-2xl'>

          <label htmlFor="name">Website Name</label>
          <input onChange={handleName} value={name} className='w-full px-2 py-1 border border-gray-400 rounded-xl my-1' type="text" />

          <label htmlFor="url">URL</label>
          <input onChange={handleUrl} value={url} className='w-full px-2 py-1 border border-gray-400 rounded-xl my-1' type="text" />

          <select onChange={handleCategory} value={category} name="category" className='w-full px-2 py-1 border border-gray-400 rounded-xl my-3'>
            <option value="">Category</option>
            <option value="development">Development</option>
            <option value="learning">Learning</option>
            <option value="entertainment">Entertainment</option>
            <option value="tools">Tools</option>
          </select>

          <label htmlFor="description">Description</label>
          <input onChange={handleDesc} value={desc} className='h-15 w-full px-2 py-1 border border-gray-400 rounded-xl my-1' type="text" />

          <input onChange={handleFavorite} checked={favorite} className='my-5' type="checkbox" /> Add To Favorites

          <div className='flex justify-end'>
            <div className='flex gap-3'>
              <button onClick={toggleDisplay} className='self-end bg-gray-300 text-black p-2 px-3 rounded-2xl'>Cancel</button>
              <button disabled={name.length <= 2 || url.length <= 2 || category == '' || desc.length <= 2} onClick={handleAdd} className='self-end bg-blue-700 text-white p-2 px-3 rounded-2xl disabled:bg-blue-500'>Save Bookmark</button>
            </div>
          </div>
        </div>
      </div>

      <main className='flex'>
        <Sidebar func={showCategories} display={sidebarDisplay} />

        <div className='md:w-3/4 w-full bg-gray-100 rounded-2xl'>

          <div className='flex justify-end'>
            <button onClick={toggleDisplay} className='self-end mx-8 bg-blue-700 text-white p-2 px-5 my-3 rounded-2xl'>Add Bookmark</button>
          </div>

          <div className='flex flex-wrap md:ml-10'>

            {bookmarks.map(bookmark => {
              return <div key={bookmark.id} className='md:w-1/4 w-full border border-gray-400 rounded-2xl py-4 px-2 m-3'>

                <div className='flex items-center gap-5'>
                  <img width={50} src={bookmark.icon} alt="" />
                  <h2 className='font-bold text-2xl truncate'>{bookmark.name.charAt(0).toUpperCase() + bookmark.name.slice(1)}</h2>
                </div>
                <p className='my-2 text-base md:truncate line-clamp-2'>{bookmark.desc}</p>
                <div className={`${bookmark.bg} ${bookmark.text} px-5 py-1 rounded-lg flex items-center justify-center w-fit`}>{bookmark.category.charAt(0).toUpperCase() + bookmark.category.slice(1)}</div>

                <div className='flex items-center'>
                  <button onClick={(e) => handleOpen(bookmark.url)} className='w-1/3 border mt-3 border-gray-400 py-1 flex items-center gap-1 justify-center'><AiFillFolderOpen className='text-gray-600' />Open</button>
                  <button onClick={(e) => handleEdit(e, bookmark.id)} className='w-1/3 border mt-3 border-gray-400 py-1 flex items-center gap-1 justify-center'><FaEdit className='text-gray-600' />Edit</button>
                  <button onClick={(e) => handleDelete(e, bookmark.id)} className='w-1/3 border mt-3 border-gray-400 py-1 flex items-center gap-1 justify-center text-red-500'><MdDelete className='text-red-500' />Delete</button>
                </div>
              </div>
            })

            }
          </div>

        </div>
      </main>
    </>
  )
}

export default App
