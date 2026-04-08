using Microsoft.AspNetCore.Mvc;
using OrderService.Data;
using OrderService.Models;
using System.Net.Http.Json;
 
namespace OrderService.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OrdersController : ControllerBase
    {
        private readonly OrderDbContext _context;
        private readonly IHttpClientFactory _httpClientFactory;
 
        public OrdersController(OrderDbContext context, IHttpClientFactory httpClientFactory)
        {
            _context = context;
            _httpClientFactory = httpClientFactory;
        }
 
        [HttpGet]
        public IActionResult GetOrders()
        {
            var orders = _context.Orders.ToList();
            return Ok(orders);
        }
 
        [HttpPost]
        public async Task<IActionResult> CreateOrder(Order order)
        {
            var client = _httpClientFactory.CreateClient();
 
            var products = await client.GetFromJsonAsync<List<InventoryProduct>>("http://localhost:5211/api/Inventory");
 
            if (products == null)
            {
                return StatusCode(500, "Could not fetch products from InventoryService.");
            }
 
            var product = products.FirstOrDefault(p =>
                p.Name.Equals(order.ProductName, StringComparison.OrdinalIgnoreCase));
 
            if (product == null)
            {
                return BadRequest("Product not found.");
            }
 
            if (order.Quantity <= 0)
            {
                return BadRequest("Quantity must be greater than 0.");
            }
 
            if (product.Stock < order.Quantity)
            {
                return BadRequest("Not enough stock available.");
            }
 
            product.Stock -= order.Quantity;
 
            var updateResponse = await client.PutAsJsonAsync(
                $"http://localhost:5211/api/Inventory/{product.Id}",
                product
            );
 
            if (!updateResponse.IsSuccessStatusCode)
            {
                return StatusCode(500, "Failed to update stock in InventoryService.");
            }
 
            _context.Orders.Add(order);
            _context.SaveChanges();
 
            return Ok(new
            {
                message = "Order created successfully.",
                order = order
            });
        }
 
        private class InventoryProduct
        {
            public int Id { get; set; }
            public string Name { get; set; } = string.Empty;
            public decimal Price { get; set; }
            public int Stock { get; set; }
            public string ImageUrl { get; set; } = string.Empty;
        }
    }
}