//?  What is the Node.js Event Loop? 
/**
 * it is an infinite loop that runs as long as there is operations in timers or long run or server before closing
 * it has priorities in render :
1. setTimeOut - setInterval 
2. long operations or os 
3. break
4. immediate
5. any close event
 */

//?What is Libuv and What Role Does It Play in Node.js?
/**
responsible for the long operations → crypt , i/o , hash
it has by default 4 threads and it distributes the operations on these thread so all run at same time

 */

//?How Does Node.js Handle Asynchronous Operations Under the Hood?

//? What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js?
/**
 * call stack is the normal line by line excution with blocking till each line is done :single thread-> like loops and conditions 
 * event queue is the place where all the operation that takes time in libuv are put in to wait for event loop to excute them based on its priority
 * Event Loop is the thing responsible for excuting the finished operations from libuv or os based on specific priorities
 */

//? What is the Node.js Thread Pool and How to Set the Thread Pool Size?
/**
 * thread pool is threads provided by libuv to be able to run multiple operations at same time without blocking 
 * but it may cause blocking or starvation when number of operations are higher that number of threads so they will wait till theres space
 * to change the size of thread pool => UV_THREADPOOL_SIZE=8
 */

//?How Does Node.js Handle Blocking and Non-Blocking Code Execution?
/**
 * Node handles this through a clean split: blocking code runs entirely on the single main thread and stops everything else
 *  until it's done. Non-blocking code done in libuv or OS, letting the main thread keep running other code
 *  while that work happens in the background.
 */