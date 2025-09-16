import React, { useState, useEffect, useCallback } from 'react';
import { Play, Pause, RotateCcw, Settings } from 'lucide-react';

const SortingVisualizer = () => {
  const [array, setArray] = useState([]);
  const [arraySize, setArraySize] = useState(50);
  const [isPlaying, setIsPlaying] = useState(false);
  const [algorithm, setAlgorithm] = useState('bubbleSort');
  const [speed, setSpeed] = useState(50);
  const [comparing, setComparing] = useState([]);
  const [sorted, setSorted] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [steps, setSteps] = useState([]);

  // Generate random array
  const generateArray = useCallback(() => {
    const newArray = [];
    for (let i = 0; i < arraySize; i++) {
      newArray.push(Math.floor(Math.random() * 300) + 10);
    }
    setArray(newArray);
    setComparing([]);
    setSorted([]);
    setCurrentStep(0);
    setSteps([]);
    setIsPlaying(false);
  }, [arraySize]);

  // Generate array on mount and when size changes
  useEffect(() => {
    generateArray();
  }, [generateArray]);

  // Sorting algorithms with step tracking
  const bubbleSort = (arr) => {
    const steps = [];
    const array = [...arr];
    const n = array.length;

    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        steps.push({
          array: [...array],
          comparing: [j, j + 1],
          sorted: []
        });

        if (array[j] > array[j + 1]) {
          [array[j], array[j + 1]] = [array[j + 1], array[j]];
          steps.push({
            array: [...array],
            comparing: [j, j + 1],
            sorted: []
          });
        }
      }
      steps.push({
        array: [...array],
        comparing: [],
        sorted: [...Array(i + 1)].map((_, idx) => n - 1 - idx)
      });
    }
    
    steps.push({
      array: [...array],
      comparing: [],
      sorted: [...Array(n)].map((_, idx) => idx)
    });

    return steps;
  };

  const insertionSort = (arr) => {
    const steps = [];
    const array = [...arr];
    const n = array.length;

    for (let i = 1; i < n; i++) {
      let key = array[i];
      let j = i - 1;

      steps.push({
        array: [...array],
        comparing: [i],
        sorted: [...Array(i)].map((_, idx) => idx)
      });

      while (j >= 0 && array[j] > key) {
        steps.push({
          array: [...array],
          comparing: [j, j + 1],
          sorted: [...Array(i)].map((_, idx) => idx)
        });

        array[j + 1] = array[j];
        j = j - 1;

        steps.push({
          array: [...array],
          comparing: [j + 1, j + 2],
          sorted: [...Array(i)].map((_, idx) => idx)
        });
      }
      array[j + 1] = key;

      steps.push({
        array: [...array],
        comparing: [],
        sorted: [...Array(i + 1)].map((_, idx) => idx)
      });
    }

    steps.push({
      array: [...array],
      comparing: [],
      sorted: [...Array(n)].map((_, idx) => idx)
    });

    return steps;
  };

  const quickSort = (arr) => {
    const steps = [];
    const array = [...arr];

    const quickSortHelper = (low, high) => {
      if (low < high) {
        const pi = partition(low, high);
        quickSortHelper(low, pi - 1);
        quickSortHelper(pi + 1, high);
      }
    };

    const partition = (low, high) => {
      const pivot = array[high];
      let i = low - 1;

      steps.push({
        array: [...array],
        comparing: [high],
        sorted: []
      });

      for (let j = low; j <= high - 1; j++) {
        steps.push({
          array: [...array],
          comparing: [j, high],
          sorted: []
        });

        if (array[j] < pivot) {
          i++;
          [array[i], array[j]] = [array[j], array[i]];
          
          steps.push({
            array: [...array],
            comparing: [i, j],
            sorted: []
          });
        }
      }
      
      [array[i + 1], array[high]] = [array[high], array[i + 1]];
      
      steps.push({
        array: [...array],
        comparing: [i + 1, high],
        sorted: []
      });

      return i + 1;
    };

    quickSortHelper(0, array.length - 1);

    steps.push({
      array: [...array],
      comparing: [],
      sorted: [...Array(array.length)].map((_, idx) => idx)
    });

    return steps;
  };

  const mergeSort = (arr) => {
    const steps = [];
    const array = [...arr];

    const mergeSortHelper = (left, right) => {
      if (left >= right) return;

      const mid = Math.floor((left + right) / 2);
      mergeSortHelper(left, mid);
      mergeSortHelper(mid + 1, right);
      merge(left, mid, right);
    };

    const merge = (left, mid, right) => {
      const leftArr = array.slice(left, mid + 1);
      const rightArr = array.slice(mid + 1, right + 1);
      
      let i = 0, j = 0, k = left;

      while (i < leftArr.length && j < rightArr.length) {
        steps.push({
          array: [...array],
          comparing: [left + i, mid + 1 + j],
          sorted: []
        });

        if (leftArr[i] <= rightArr[j]) {
          array[k] = leftArr[i];
          i++;
        } else {
          array[k] = rightArr[j];
          j++;
        }
        k++;

        steps.push({
          array: [...array],
          comparing: [k - 1],
          sorted: []
        });
      }

      while (i < leftArr.length) {
        array[k] = leftArr[i];
        i++;
        k++;
        steps.push({
          array: [...array],
          comparing: [k - 1],
          sorted: []
        });
      }

      while (j < rightArr.length) {
        array[k] = rightArr[j];
        j++;
        k++;
        steps.push({
          array: [...array],
          comparing: [k - 1],
          sorted: []
        });
      }
    };

    mergeSortHelper(0, array.length - 1);

    steps.push({
      array: [...array],
      comparing: [],
      sorted: [...Array(array.length)].map((_, idx) => idx)
    });

    return steps;
  };

  const heapSort = (arr) => {
    const steps = [];
    const array = [...arr];
    const n = array.length;

    const heapify = (n, i) => {
      let largest = i;
      const left = 2 * i + 1;
      const right = 2 * i + 2;

      if (left < n && array[left] > array[largest]) {
        largest = left;
      }

      if (right < n && array[right] > array[largest]) {
        largest = right;
      }

      if (largest !== i) {
        steps.push({
          array: [...array],
          comparing: [i, largest],
          sorted: []
        });

        [array[i], array[largest]] = [array[largest], array[i]];

        steps.push({
          array: [...array],
          comparing: [i, largest],
          sorted: []
        });

        heapify(n, largest);
      }
    };

    // Build heap
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
      heapify(n, i);
    }

    // Extract elements from heap
    for (let i = n - 1; i > 0; i--) {
      steps.push({
        array: [...array],
        comparing: [0, i],
        sorted: []
      });

      [array[0], array[i]] = [array[i], array[0]];

      steps.push({
        array: [...array],
        comparing: [0, i],
        sorted: [...Array(n - i)].map((_, idx) => n - 1 - idx)
      });

      heapify(i, 0);
    }

    steps.push({
      array: [...array],
      comparing: [],
      sorted: [...Array(n)].map((_, idx) => idx)
    });

    return steps;
  };

  const algorithms = {
    bubbleSort: { name: 'Bubble Sort', func: bubbleSort },
    insertionSort: { name: 'Insertion Sort', func: insertionSort },
    quickSort: { name: 'Quick Sort', func: quickSort },
    mergeSort: { name: 'Merge Sort', func: mergeSort },
    heapSort: { name: 'Heap Sort', func: heapSort }
  };

  const startSorting = () => {
    if (steps.length === 0) {
      const sortingSteps = algorithms[algorithm].func(array);
      setSteps(sortingSteps);
    }
    setIsPlaying(true);
  };

  const pauseSorting = () => {
    setIsPlaying(false);
  };

  const resetSorting = () => {
    setIsPlaying(false);
    setCurrentStep(0);
    setSteps([]);
    setComparing([]);
    setSorted([]);
    generateArray();
  };

  // Animation loop
  useEffect(() => {
    let interval;
    if (isPlaying && steps.length > 0 && currentStep < steps.length) {
      interval = setInterval(() => {
        const step = steps[currentStep];
        setArray(step.array);
        setComparing(step.comparing);
        setSorted(step.sorted);
        setCurrentStep(prev => prev + 1);
      }, 101 - speed);
    } else if (currentStep >= steps.length && isPlaying) {
      setIsPlaying(false);
    }

    return () => clearInterval(interval);
  }, [isPlaying, currentStep, steps, speed]);

  const getBarColor = (index) => {
    if (sorted.includes(index)) return 'bg-green-500';
    if (comparing.includes(index)) return 'bg-red-500';
    return 'bg-blue-400';
  };

  const maxHeight = Math.max(...array);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center pb-8 mb-8 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Sorting Algorithm Visualizer
        </h1>

        {/* Controls */}
        {/* <div className="bg-gray-800 rounded-lg p-6 mb-6">
          <div className="flex flex-cols-20 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-2">Algorithm</label>
              <select
                value={algorithm}
                onChange={(e) => {
                  setAlgorithm(e.target.value);
                  resetSorting();
                }}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500"
                disabled={isPlaying}
              >
                {Object.entries(algorithms).map(([key, { name }]) => (
                  <option key={key} value={key}>{name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Array Size: {arraySize}</label>
              <input
                type="range"
                min="10"
                max="100"
                value={arraySize}
                onChange={(e) => setArraySize(Number(e.target.value))}
                className="w-full"
                disabled={isPlaying}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Speed: {speed}%</label>
              <input
                type="range"
                min="1"
                max="100"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div className="flex items-end space-x-2">
              <button
                onClick={isPlaying ? pauseSorting : startSorting}
                className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md transition-colors"
                disabled={steps.length > 0 && currentStep >= steps.length}
              >
                {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                <span className="ml-2">{isPlaying ? 'Pause' : 'Start'}</span>
              </button>

              <button
                onClick={resetSorting}
                className="flex items-center px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded-md transition-colors"
              >
                <RotateCcw size={16} />
                <span className="ml-2">Reset</span>
              </button>

              <button
                onClick={generateArray}
                className="flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 rounded-md transition-colors"
                disabled={isPlaying}
              >
                <Settings size={16} />
                <span className="ml-2">New Array</span>
              </button>
            </div>
          </div>

          {/* Legend */}
          {/* <div className="flex flex-wrap items-center gap-4 text-sm">
            <div className="flex items-center">
              <div className="w-4 h-4 bg-blue-400 rounded mr-2"></div>
              <span>Unsorted</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-red-500 rounded mr-2"></div>
              <span>Comparing</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
              <span>Sorted</span>
            </div>
            <div className="ml-auto">
              Step: {currentStep} / {steps.length}
            </div>
          </div>
        </div>  */}
        <div className="bg-gray-800 rounded-lg p-6 mb-6">
          {/* Grid with single column rows */}
          <div className="grid grid-cols-1 gap-4 mb-4">
            
            {/* Algorithm */}
            <div>
              <label className="block text-sm font-medium mb-2">Algorithm</label>
              <select
                value={algorithm}
                onChange={(e) => {
                  setAlgorithm(e.target.value);
                  resetSorting();
                }}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500"
                disabled={isPlaying}
              >
                {Object.entries(algorithms).map(([key, { name }]) => (
                  <option key={key} value={key}>{name}</option>
                ))}
              </select>
            </div>

            {/* Array Size */}
            <div>
              <label className="block text-sm font-medium mb-2">Array Size: {arraySize}</label>
              <input
                type="range"
                min="10"
                max="100"
                value={arraySize}
                onChange={(e) => setArraySize(Number(e.target.value))}
                className="w-full"
                disabled={isPlaying}
              />
            </div>

            {/* Speed */}
            <div>
              <label className="block text-sm font-medium mb-2">Speed: {speed}%</label>
              <input
                type="range"
                min="1"
                max="100"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="w-full"
              />
            </div>

            {/* Buttons in same row */}
            <div className="flex items-center space-x-2">
              <button
                onClick={isPlaying ? pauseSorting : startSorting}
                className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md transition-colors"
                disabled={steps.length > 0 && currentStep >= steps.length}
              >
                {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                <span className="ml-2">{isPlaying ? 'Pause' : 'Start'}</span>
              </button>

              <button
                onClick={resetSorting}
                className="flex items-center px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded-md transition-colors"
              >
                <RotateCcw size={16} />
                <span className="ml-2">Reset</span>
              </button>

              <button
                onClick={generateArray}
                className="flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 rounded-md transition-colors"
                disabled={isPlaying}
              >
                <Settings size={16} />
                <span className="ml-2">New Array</span>
              </button>
            </div>
          </div>

          {/* Legend at last row */}
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <div className="flex items-center">
              <div className="w-4 h-4 bg-blue-400 rounded mr-2"></div>
              <span>Unsorted</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-red-500 rounded mr-2"></div>
              <span>Comparing</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
              <span>Sorted</span>
            </div>
            <div className="ml-auto">
              Step: {currentStep} / {steps.length}
            </div>
          </div>
        </div>


        {/* Visualization */}
        <div className="bg-gray-800 rounded-lg p-6">
          <div className="flex items-end justify-center space-x-1 h-96 overflow-hidden">
            {array.map((value, index) => (
              <div
                key={index}
                className={`${getBarColor(index)} transition-colors duration-200 rounded-t`}
                style={{
                  height: `${(value / maxHeight) * 360}px`,
                  width: `${Math.max(800 / array.length - 2, 2)}px`,
                  minWidth: '2px'
                }}
                title={`Index: ${index}, Value: ${value}`}
              />
            ))}
          </div>
        </div>

        {/* Algorithm Info */}
        <div className="bg-gray-800 rounded-lg p-6 mt-6">
          <h3 className="text-xl font-semibold mb-3">{algorithms[algorithm].name}</h3>
          <div className="text-sm text-gray-300">
            {algorithm === 'bubbleSort' && 'Time Complexity: O(n²) | Space Complexity: O(1) | Stable: Yes'}
            {algorithm === 'insertionSort' && 'Time Complexity: O(n²) | Space Complexity: O(1) | Stable: Yes'}
            {algorithm === 'quickSort' && 'Time Complexity: O(n log n) avg, O(n²) worst | Space Complexity: O(log n) | Stable: No'}
            {algorithm === 'mergeSort' && 'Time Complexity: O(n log n) | Space Complexity: O(n) | Stable: Yes'}
            {algorithm === 'heapSort' && 'Time Complexity: O(n log n) | Space Complexity: O(1) | Stable: No'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SortingVisualizer;
