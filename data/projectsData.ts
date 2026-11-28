interface Project {
  title: string,
  description: string,
  href?: string,
  imgSrc?: string,
}

const projectsData: Project[] = [
  {
    title: '少数派写作| P人的时间管理实践',
    description: `How do we overcome procratination`,
    imgSrc: '/static/images/productive.png',
    href: 'https://sspai.com/post/95280',
  },

  {
    title: 'Pelicanflow | My Rhino3D Plugin',
    description: `Pelicanflow is my on-going rhino3d toolkit for urban design and urban data analysis.`,
    imgSrc: '/static/images/pelicanflow.jpg',
    href: 'https://pelicanflowspace.vercel.app/tools/Pelicanflow2Release',
  },
  
  {
    title: 'Urban Walkability Viewer | My urbanist toolbox',
    description: `West London webviewer is a webapp to explore london from data`,
    imgSrc: '/static/images/Demo.gif',
    href: 'https://pelicanflowspace.vercel.app/maps/WestLondonMap.html',
  },
  
]

export default projectsData
