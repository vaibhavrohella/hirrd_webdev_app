# 🎯 Sorting Algorithm Visualizer

An interactive web application that brings sorting algorithms to life through dynamic visualizations. Built with React and modern web technologies, this educational tool helps users understand how different sorting algorithms work by showing real-time step-by-step execution.

## 🚀 Live Demo

[View Live Application](https://your-vercel-url.vercel.app)

## 📸 Screenshots

![Sorting Visualizer Demo](https://via.placeholder.com/800x400/1e293b/ffffff?text=Sorting+Algorithm+Visualizer)

## ✨ Features

### 🔄 Multiple Sorting Algorithms
- **Bubble Sort** - Simple comparison-based algorithm
- **Insertion Sort** - Builds sorted array one element at a time  
- **Quick Sort** - Efficient divide-and-conquer algorithm
- **Merge Sort** - Stable divide-and-conquer sorting
- **Heap Sort** - Comparison-based sorting using heap data structure

### 🎮 Interactive Controls
- **Play/Pause** - Control animation flow
- **Speed Control** - Adjust visualization speed (1-100%)
- **Array Size** - Customize array length (10-100 elements)
- **Reset Function** - Start fresh with new random data
- **Generate New Array** - Create random datasets

### 🎨 Visual Feedback
- **Color-coded Bars:**
  - 🔵 Blue: Unsorted elements
  - 🔴 Red: Elements being compared
  - 🟢 Green: Elements in final sorted position
- **Real-time Animation** - Watch algorithms work step by step
- **Progress Tracking** - See current step and total steps

### 📊 Educational Information
- **Algorithm Complexity** - Time and space complexity for each algorithm
- **Stability Information** - Whether algorithm maintains relative order
- **Step Counter** - Track progress through sorting process

## 🛠️ Built With

- **Frontend Framework:** React 18
- **Build Tool:** Vite
- **Styling:** CSS3 with Custom Properties
- **Icons:** Lucide React
- **State Management:** React Hooks (useState, useEffect, useCallback)
- **Deployment:** Vercel

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/your-username/sorting-algorithm-visualizer.git
cd sorting-algorithm-visualizer
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open in browser**
Navigate to `http://localhost:5173`

### Build for Production
```bash
npm run build
```

## 🎯 How to Use

1. **Select Algorithm:** Choose from 5 different sorting algorithms
2. **Adjust Settings:** 
   - Set array size (10-100 elements)
   - Control animation speed (1-100%)
3. **Generate Data:** Click "New Array" for random data
4. **Start Visualization:** Hit "Start" to begin animation
5. **Control Playback:** Use Play/Pause to control flow
6. **Reset:** Click "Reset" to start over

## 📚 Algorithm Details

### Bubble Sort
- **Time Complexity:** O(n²)
- **Space Complexity:** O(1)
- **Stable:** Yes
- **Description:** Repeatedly compares adjacent elements and swaps them if they're in wrong order

### Insertion Sort  
- **Time Complexity:** O(n²)
- **Space Complexity:** O(1)
- **Stable:** Yes
- **Description:** Builds sorted array one element at a time by inserting elements in correct position

### Quick Sort
- **Time Complexity:** O(n log n) average, O(n²) worst case
- **Space Complexity:** O(log n)
- **Stable:** No
- **Description:** Divide-and-conquer algorithm that partitions array around pivot element

### Merge Sort
- **Time Complexity:** O(n log n)
- **Space Complexity:** O(n)
- **Stable:** Yes
- **Description:** Divide-and-conquer algorithm that recursively divides and merges sorted subarrays

### Heap Sort
- **Time Complexity:** O(n log n)
- **Space Complexity:** O(1)
- **Stable:** No
- **Description:** Uses binary heap data structure to repeatedly extract maximum element

## 🏗️ Project Structure

```
sorting-algorithm-visualizer/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx          # Main application component
│   ├── App.css          # Styling
│   ├── index.css        # Global styles
│   └── main.jsx         # Entry point
├── package.json
├── vite.config.js
└── README.md
```

## 🔧 Technical Implementation

### State Management
- **React Hooks:** useState, useEffect, useCallback for efficient state management
- **Animation Control:** setInterval-based animation loop with speed controls
- **Step Tracking:** Each algorithm generates step-by-step execution data

### Algorithm Implementation
- **Modular Design:** Each sorting algorithm implemented as separate function
- **Step Generation:** Algorithms generate visualization steps showing array state changes
- **Comparison Tracking:** Records which elements are being compared at each step

### Performance Optimizations
- **Memoization:** useCallback to prevent unnecessary re-renders
- **Efficient Rendering:** Optimized bar width calculations for different array sizes
- **Smooth Animations:** CSS transitions for visual feedback

## 🎨 Design Features

- **Responsive Design:** Works on desktop, tablet, and mobile devices
- **Dark Theme:** Modern dark UI with gradient accents
- **Smooth Animations:** CSS transitions and transforms
- **Intuitive Controls:** Clean, accessible interface design
- **Visual Hierarchy:** Clear separation of controls, visualization, and information

## 📱 Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📋 Future Enhancements

- [ ] Additional sorting algorithms (Radix Sort, Counting Sort)
- [ ] Sound effects for comparisons and swaps
- [ ] Algorithm comparison mode
- [ ] Custom data input
- [ ] Export visualization as GIF/video
- [ ] Multiple array visualization simultaneously
- [ ] Performance metrics dashboard

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@your-username](https://github.com/your-username)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/your-profile)
- Portfolio: [your-portfolio.com](https://your-portfolio.com)

## 🙏 Acknowledgments

- Inspiration from various sorting algorithm visualizations
- React and Vite communities for excellent documentation
- Lucide React for beautiful icons

---

⭐ **Star this repository if you found it helpful!**