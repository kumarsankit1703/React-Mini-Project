import { useState } from "react";
import "./App.css";
import { data } from "./components/contants/data";

const List = ({ list, addFileAndFolder }) => {
  const [isExpand, setIsExpand] = useState({});
  const handleToggle = (id) => {
    setIsExpand((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };
  return (
    <div className="folder-container">
      {list?.map((node) => (
        <div className="folder-container">
          {/* node.isFolder check is it is true then + icon shows in front of Name */}
          {node.isFolder && (
            <span onClick={() => handleToggle(node.name)}>
              {/* isExpand help folder to toggle or Expand the folder into nested level */}
              {isExpand?.[node.name] ? "-" : "+"}
            </span>
          )}

          {/* Folder File Image with Folder File Name */}
          <span>
            {node.isFolder ? "📁" : "📄"} {node.name}
          </span>

         {
          node.isFolder && <>
             <button className="btn-add-folder" onClick={() => addFileAndFolder(node.id, 'folder')}>➕ Folder</button>
          <button className="btn-add-folder" onClick={() => addFileAndFolder(node.id, 'file')}>➕ File</button>
          </>
         }

          {/* isExpand?.[node.name] isExpand.['Folder1']  help to expand which folder should be shown or expand */}
          {isExpand?.[node.name] && node.isFolder && (
            <List list={node.children} addFileAndFolder={addFileAndFolder} />
          )}
        </div>
      ))}
    </div>
  );
};

function App() {
  const [explorerData, setExplorerData] = useState(data);

  const addFileAndFolder = (parentId, type) => {
    let name = prompt("Enter Name")
    let addFileFolder = {
      id: Date.now().toString(36),
      name : name,
      isFolder: type == "folder",
      children: []
    }
    const updateTree =  (list) => {
      return list.map((node) => {
        if(node.id === parentId){
          return {
            ...node,
            children: [...node.children,addFileFolder ]
          }
        }
        if(node.children){
          return {
            ...node,
            children: updateTree(node.children)
          }
        }
        return node
      })
    }

    setExplorerData(prev => updateTree(prev))
  }

  return (
    <div className="App">
      <h1>File/Explorer</h1>
      <List list={explorerData} addFileAndFolder={addFileAndFolder} />
    </div>
  );
}

export default App;
