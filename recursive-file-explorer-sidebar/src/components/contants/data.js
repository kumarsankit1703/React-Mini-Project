export const data = [
  {
    id: Date.now().toString(36),
    name: "Folder 1",
    isFolder: true,
    children: [
      {
        id: Date.now().toString(36),
        name: "NestedFolder 1.js",
        isFolder: true,
        children: [
          {
            id: Date.now().toString(36),
            name: "home.js",
            isFolder: false,
            children: [],
          },
          {
            id: Date.now().toString(36),
            name: "home.css",
            isFolder: false,
            children: [],
          },
        ],
      },
    ],
  },
  {
    id: Date.now().toString(36),
    name: "Folder 2",
    isFolder: true,
    children: [
      {
        id: Date.now().toString(36),
        name: "Nested-Folder 2",
        isFolder: true,
        children: [
          {
            id: Date.now().toString(36),
            name: "Nested-file.js",
            isFolder: false,
            children: [],
          },
          {
            id: Date.now().toString(36),
            name: "Nested-file.css",
            isFolder: false,
            children: [
              {
                id: Date.now().toString(36),
                name: "Deep-Neted-File.test",
                isFolder: false,
                children: [],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: Date.now().toString(36),
    name: "Folder 3",
    isFolder: true,
    children: [
      {
        id: Date.now().toString(36),
        name: "Nested-folder3",
        isFolder: true,
        children: [
          {
            id: Date.now().toString(36),
            name: "Deep-Nested-Folder3",
            isFolder: true,
            children: [
              {
                id: Date.now().toString(36),
                name: "Nested-file-4.css",
                isFolder: false,
                children: [],
              },
               {
                id: Date.now().toString(36),
                name: "Nested-file-4.test.story",
                isFolder: false,
                children: [],
              },
            ],
          },
          {
            id: Date.now().toString(36),
            name: "Nested-file-3.css",
            isFolder: false,
            children: [],
          },
        ],
      },
    ],
  },
  {
    id: Date.now().toString(36),
    name: "Folder 4",
    isFolder: true,
    children: [
      {
        id: Date.now().toString(36),
        name: "Nested-folder",
        isFolder: true,
        children: [
          {
            id: Date.now().toString(36),
            name: "Nested-file.js",
            isFolder: false,
            children: [],
          },
          {
            id: Date.now().toString(36),
            name: "Nested-file.css",
            isFolder: false,
            children: [],
          },
        ],
      },
    ],
  },
  {
    id: Date.now().toString(36),
    name: "Folder 5",
    isFolder: true,
    children: [
      {
        id: Date.now().toString(36),
        name: "Nested-file",
        isFolder: false,
        children: [],
      },
    ],
  },
];
